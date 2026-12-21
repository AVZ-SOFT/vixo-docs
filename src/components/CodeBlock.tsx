import { useState } from "react";

interface CodeBlockProps {
  code: string;
  label?: string;
}

export function CodeBlock({ code, label = "" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1300);
    });
  };

  return (
    <div className="code-wrap">
      <button className="copy-btn" type="button" onClick={handleCopy}>
        {copied ? "✓ Copiado" : `Copiar ${label}`.trim()}
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
