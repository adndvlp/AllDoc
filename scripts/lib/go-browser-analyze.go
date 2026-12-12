package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"go/ast"
	"go/importer"
	"go/parser"
	"go/token"
	"go/types"
	"io"
	"os"
	"slices"
	"strconv"
	"strings"
)

type suggestion struct {
	Label      string `json:"label"`
	InsertText string `json:"insertText"`
	Detail     string `json:"detail,omitempty"`
}

type restrictedImporter struct {
	exported types.Importer
	allowed  []string
}

func (i restrictedImporter) Import(name string) (*types.Package, error) {
	if !slices.Contains(i.allowed, name) {
		return nil, fmt.Errorf("paquete fuera del perfil de Go: %s", name)
	}
	return i.exported.Import(name)
}

func archivePaths() (map[string]string, error) {
	file, err := os.Open("/lib/importcfg")
	if err != nil {
		return nil, err
	}
	defer file.Close()
	paths := make(map[string]string)
	scanner := bufio.NewScanner(file)
	for scanner.Scan() {
		name, path, ok := strings.Cut(strings.TrimPrefix(scanner.Text(), "packagefile "), "=")
		if ok {
			paths[name] = path
		}
	}
	return paths, scanner.Err()
}

func fieldNames(typ types.Type, names map[string]bool, seen map[types.Type]bool) {
	typ = types.Unalias(typ)
	if pointer, ok := typ.(*types.Pointer); ok {
		typ = types.Unalias(pointer.Elem())
	}
	if seen[typ] {
		return
	}
	seen[typ] = true
	if structure, ok := typ.Underlying().(*types.Struct); ok {
		for field := range structure.Fields() {
			names[field.Name()] = true
			if field.Embedded() {
				fieldNames(field.Type(), names, seen)
			}
		}
	}
}

func members(info *types.Info, pkg *types.Package, expression ast.Expr) []types.Object {
	if id, ok := expression.(*ast.Ident); ok {
		if imported, ok := info.Uses[id].(*types.PkgName); ok {
			scope := imported.Imported().Scope()
			var objects []types.Object
			for _, name := range scope.Names() {
				if object := scope.Lookup(name); object.Exported() {
					objects = append(objects, object)
				}
			}
			return objects
		}
	}
	receiver := info.Types[expression]
	if receiver.Type == nil {
		return nil
	}
	names := make(map[string]bool)
	methodType := receiver.Type
	if receiver.Addressable() {
		underlying := types.Unalias(methodType).Underlying()
		if _, pointer := underlying.(*types.Pointer); !pointer && !types.IsInterface(methodType) {
			methodType = types.NewPointer(methodType)
		}
	}
	for method := range types.NewMethodSet(methodType).Methods() {
		names[method.Obj().Name()] = true
	}
	if !receiver.IsType() {
		fieldNames(receiver.Type, names, make(map[types.Type]bool))
	}
	var objects []types.Object
	for name := range names {
		object, _, _ := types.LookupFieldOrMethod(receiver.Type, receiver.Addressable(), pkg, name)
		if object != nil {
			objects = append(objects, object)
		}
	}
	return objects
}

func scoped(info *types.Info, file *ast.File, at token.Pos) []types.Object {
	root := info.Scopes[file]
	if root == nil {
		return nil
	}
	inner := root.Innermost(at)
	var objects []types.Object
	for scope := inner; scope != nil && scope != types.Universe; scope = scope.Parent() {
		for _, name := range scope.Names() {
			owner, item := inner.LookupParent(name, at)
			if owner == scope {
				objects = append(objects, item)
			}
		}
	}
	return objects
}

func analyze(offset int, prefix string, allowed []string) ([]suggestion, error) {
	result := make([]suggestion, 0)
	set := token.NewFileSet()
	file, _ := parser.ParseFile(set, "main.go", nil, parser.ParseComments|parser.SkipObjectResolution)
	if file == nil || file.Name == nil || file.Name.Name != "main" {
		return result, nil
	}
	tokens := set.File(file.Pos())
	if tokens == nil || offset < 0 || offset > tokens.Size() {
		return result, nil
	}
	at := tokens.Pos(offset)
	for _, comment := range file.Comments {
		if at >= comment.Pos() && at < comment.End() {
			return result, nil
		}
	}
	paths, err := archivePaths()
	if err != nil {
		return nil, err
	}
	lookup := func(name string) (io.ReadCloser, error) {
		if path, ok := paths[name]; ok {
			return os.Open(path)
		}
		return nil, fmt.Errorf("sin archivo de exportación: %s", name)
	}
	info := &types.Info{Scopes: make(map[ast.Node]*types.Scope), Uses: make(map[*ast.Ident]types.Object),
		Types: make(map[ast.Expr]types.TypeAndValue)}
	config := types.Config{GoVersion: "go1.27", Sizes: types.SizesFor("gc", "wasm"),
		Importer: restrictedImporter{importer.ForCompiler(set, "gc", lookup), allowed}, Error: func(error) {}}
	pkg, _ := config.Check("main", set, []*ast.File{file}, info)
	var selector *ast.SelectorExpr
	ast.Inspect(file, func(node ast.Node) bool {
		if candidate, ok := node.(*ast.SelectorExpr); ok && candidate.Sel.Pos() == at {
			selector = candidate
			return false
		}
		return selector == nil
	})
	var candidates []types.Object
	if selector != nil {
		candidates = members(info, pkg, selector.X)
	} else {
		candidates = scoped(info, file, at)
	}
	slices.SortFunc(candidates, func(a, b types.Object) int { return strings.Compare(a.Name(), b.Name()) })
	for _, object := range candidates {
		name := object.Name()
		if name == "_" || !strings.HasPrefix(name, prefix) {
			continue
		}
		item := suggestion{Label: name, InsertText: name}
		if imported, ok := object.(*types.PkgName); ok {
			item.Detail = imported.Imported().Path()
		} else if typ := object.Type(); typ != nil {
			detail := types.TypeString(typ, func(p *types.Package) string { return p.Name() })
			if len(detail) <= 512 {
				item.Detail = detail
			}
		}
		result = append(result, item)
		if len(result) == 60 {
			break
		}
	}
	return result, nil
}

func main() {
	if len(os.Args) < 3 {
		os.Exit(1)
	}
	offset, err := strconv.Atoi(os.Args[1])
	if err != nil {
		os.Exit(1)
	}
	result, err := analyze(offset, os.Args[2], os.Args[3:])
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	if err := json.NewEncoder(os.Stdout).Encode(result); err != nil {
		os.Exit(1)
	}
}
