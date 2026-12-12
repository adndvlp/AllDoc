type Diagnostic = {id: string; severity: string; line: number};
type Execution = {stdout: string; stderr: string; status: number; diagnostics?: readonly Diagnostic[]};
type Expected = Execution | Diagnostic;
export function csharpWebRecipes(): Promise<readonly {
  id: string; minimumLanguageVersion: string; input?: {stdin?: string; args?: readonly string[]};
  original: {source: string; expected: unknown};
  edited: {source: string; expected: Execution};
}[]>;
export function csharpRecipePassed(outcome: {phase: string; stdout?: string; stderr?: string; exit?: number;
  diagnostics?: readonly (Diagnostic & {column?: number; start?: number; length?: number})[]}, expected: Expected): boolean;
export function readCsharpBrowserEvidence(): {recipes: readonly string[]; completion: boolean};
