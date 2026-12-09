/**
 * Minimal inline rich text: renders `[label](href)` as links, everything
 * else as plain text. Internal links use next/link; external use anchors.
 */
import Link from "next/link";
import { Fragment } from "react";

export function RichText({ text }: { text: string }) {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const [full, label, href] = match;
    const isInternal = href.startsWith("/");
    nodes.push(
      isInternal ? (
        <Link
          key={match.index}
          href={href}
          className="font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-2 transition-colors duration-300 hover:decoration-brand-red"
        >
          {label}
        </Link>
      ) : (
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-2 transition-colors duration-300 hover:decoration-brand-red"
        >
          {label}
        </a>
      ),
    );
    last = match.index + full.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}
