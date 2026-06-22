"use client";

import dynamic from "next/dynamic";
import type { OnMount } from "@monaco-editor/react";

// Monaco can't render on the server; load it client-only.
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-ash-400">
      Loading editor…
    </div>
  ),
});

/** Handle the playground uses to query the editor's TypeScript diagnostics. */
export interface EditorApi {
  getTypeErrors: () => Promise<string[]>;
}

type MessageText = string | { messageText: MessageText; next?: MessageText[] };

/** Flatten Monaco's nested diagnostic message chain into a single string. */
function flattenMessage(message: MessageText): string {
  if (typeof message === "string") return message;
  const parts = [message.messageText];
  for (const child of message.next ?? []) parts.push(flattenMessage(child));
  return parts.map((p) => (typeof p === "string" ? p : flattenMessage(p))).join(" ");
}

export function CodeEditor({
  path,
  value,
  onChange,
  onReady,
}: {
  /** Unique model path so each challenge gets its own URI + diagnostics. */
  path: string;
  value: string;
  onChange: (value: string) => void;
  onReady?: (api: EditorApi) => void;
}) {
  const handleMount: OnMount = (editor, monaco) => {
    // Match a real strict TypeScript experience.
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      lib: ["es2020", "dom"],
      strict: true,
      noImplicitAny: true,
      strictNullChecks: true,
      allowNonTsExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
    });

    monaco.editor.defineTheme("forge-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#0e1118",
        "editorGutter.background": "#0e1118",
        "editor.lineHighlightBackground": "#141823",
        "editorLineNumber.foreground": "#3b4356",
        "editorLineNumber.activeForeground": "#8b93a7",
      },
    });
    monaco.editor.setTheme("forge-dark");

    const api: EditorApi = {
      getTypeErrors: async () => {
        const model = editor.getModel();
        if (!model) return [];
        const getWorker = await monaco.languages.typescript.getTypeScriptWorker();
        const worker = await getWorker(model.uri);
        const uri = model.uri.toString();
        const [semantic, syntactic] = await Promise.all([
          worker.getSemanticDiagnostics(uri),
          worker.getSyntacticDiagnostics(uri),
        ]);
        return [...syntactic, ...semantic].map((d) =>
          flattenMessage(d.messageText as MessageText)
        );
      },
    };
    onReady?.(api);
  };

  return (
    <MonacoEditor
      language="typescript"
      path={path}
      theme="forge-dark"
      value={value}
      onChange={(next) => onChange(next ?? "")}
      onMount={handleMount}
      options={{
        fontSize: 14,
        fontFamily:
          "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        smoothScrolling: true,
        padding: { top: 14, bottom: 14 },
        tabSize: 2,
        renderLineHighlight: "line",
        automaticLayout: true,
        scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
      }}
    />
  );
}
