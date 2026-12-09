"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CodeBlock({
  code,
  title,
  lang = "js",
}: {
  code: string;
  title?: string;
  lang?: string;
}) {
  const [copied, setCopied] = useState(false);
  const trimmed = code.trimEnd();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      dir="ltr"
      className="rounded-lg border border-border bg-[#0d0d14] overflow-hidden my-4 text-left"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-[#101018]">
        <span className="text-xs text-muted-foreground font-mono">
          {title || lang}
        </span>
        <button
          onClick={copy}
          className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center gap-1 text-xs"
          aria-label="کپی کد"
        >
          {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          {copied ? "کپی شد" : "کپی"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6 code-font">
        <code>{trimmed}</code>
      </pre>
    </div>
  );
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code dir="ltr" className="code-font inline-block text-[13px] bg-muted border border-border rounded px-1.5 py-0.5 mx-0.5 text-primary">
      {children}
    </code>
  );
}
