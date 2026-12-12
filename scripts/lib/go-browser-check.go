package main

import (
	"fmt"
	"go/parser"
	"go/token"
	"os"
	"slices"
	"strconv"
	"strings"
)

func reject(message any) {
	fmt.Fprintln(os.Stderr, message)
	os.Exit(1)
}

func main() {
	positions := token.NewFileSet()
	file, err := parser.ParseFile(positions, "main.go", nil, parser.ParseComments)
	if err != nil {
		reject(err)
	}
	if file.Name.Name != "main" {
		reject("main.go debe declarar package main")
	}
	for _, spec := range file.Imports {
		name, err := strconv.Unquote(spec.Path.Value)
		if err != nil || !slices.Contains(os.Args[1:], name) {
			reject(fmt.Sprintf("%s: paquete fuera del perfil de prueba: %s", positions.Position(spec.Pos()), spec.Path.Value))
		}
	}
	for _, group := range file.Comments {
		for _, comment := range group.List {
			if strings.HasPrefix(comment.Text, "//go:") || strings.HasPrefix(comment.Text, "//line ") || strings.HasPrefix(comment.Text, "/*line ") {
				reject(fmt.Sprintf("%s: directiva fuera del perfil de prueba", positions.Position(comment.Pos())))
			}
		}
	}
}
