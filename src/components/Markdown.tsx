import { Fragment, type ReactNode } from "react";

/**
 * A deliberately tiny Markdown renderer covering exactly what challenge prompts
 * use: paragraphs, bullet lists, **bold**, and `inline code`. Avoids pulling in
 * a full Markdown dependency. Content is authored by us, not user input.
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  // Split on `code` and **bold** while keeping the delimiters.
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="rounded bg-coal-800 px-1.5 py-0.5 font-mono text-[0.85em] text-ember-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-ash-300">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <div className="space-y-3 text-sm leading-relaxed text-ash-400">
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={bi} className="ml-1 space-y-1.5">
              {lines.map((line, li) => (
                <li key={li} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember-400" />
                  <span>{renderInline(line.replace(/^\s*-\s+/, ""), `${bi}-${li}`)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={bi}>{renderInline(block, `p-${bi}`)}</p>;
      })}
    </div>
  );
}
