import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Same small markdown dialect as the blog: `## `, `### `, `- `, blank lines,
 * `[label](url)`, and `**bold**`. Server-rendered so the copy is in the HTML.
 */
export function RichProse({ body, className }: { body: string; className?: string }) {
  const lines = body.trim().split(/\r?\n/);
  const out: ReactNode[] = [];
  let listBuffer: string[] | null = null;
  let paraBuffer: string[] = [];

  const flushPara = () => {
    if (!paraBuffer.length) return;
    const text = paraBuffer.join(" ");
    out.push(
      <p key={`p-${out.length}`} className="my-5 text-ink-200 leading-relaxed md:text-lg">
        {renderInline(text)}
      </p>
    );
    paraBuffer = [];
  };
  const flushList = () => {
    if (!listBuffer?.length) {
      listBuffer = null;
      return;
    }
    out.push(
      <ul key={`ul-${out.length}`} className="my-5 ml-5 list-disc space-y-1.5 text-ink-200 md:text-lg">
        {listBuffer.map((li, i) => (
          <li key={i}>{renderInline(li)}</li>
        ))}
      </ul>
    );
    listBuffer = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushList();
      out.push(
        <h2 key={`h2-${out.length}`} className="mt-12 font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
          {line.slice(3)}
        </h2>
      );
      continue;
    }
    if (line.startsWith("### ")) {
      flushPara();
      flushList();
      out.push(
        <h3 key={`h3-${out.length}`} className="mt-8 font-display text-xl font-bold tracking-tight text-white">
          {line.slice(4)}
        </h3>
      );
      continue;
    }
    if (line.startsWith("- ")) {
      flushPara();
      listBuffer = listBuffer || [];
      listBuffer.push(line.slice(2));
      continue;
    }
    flushList();
    paraBuffer.push(line);
  }
  flushPara();
  flushList();

  return <div className={className}>{out}</div>;
}

function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(boldify(text.slice(last, match.index), parts.length));
    const href = match[2];
    const external = /^https?:\/\//.test(href);
    parts.push(
      external ? (
        <a key={`a-${parts.length}`} href={href} target="_blank" rel="noopener noreferrer" className="text-brass-300 underline-offset-4 hover:underline">
          {match[1]}
        </a>
      ) : (
        <Link key={`a-${parts.length}`} href={href} className="text-brass-300 underline-offset-4 hover:underline">
          {match[1]}
        </Link>
      )
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(boldify(text.slice(last), parts.length));
  return parts;
}

function boldify(text: string, keyBase: number): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <strong key={`b-${keyBase}-${parts.length}`} className="text-white">
        {match[1]}
      </strong>
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length === 1 ? parts[0] : parts;
}
