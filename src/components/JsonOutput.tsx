"use client";

import { useState } from "react";
import type { GenerateResponse } from "@/types/mock-data";

interface Props { result: GenerateResponse; onClear: () => void; }

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function JsonOutput({ result, onClear }: Props) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(result.data, null, 2);
  async function copy() { await navigator.clipboard.writeText(json); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }
  function download() {
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = `${result.type}-${slugify(result.country ?? "global")}-${result.count}.json`; link.click(); URL.revokeObjectURL(url);
  }
  return <section className="panel output-panel">
    <div className="output-top"><div><span className="eyebrow">GENERATED OUTPUT</span><h2>{result.count} {result.type} records</h2></div><button className="clear" onClick={onClear}>Clear</button></div>
    <div className="chips"><span>{result.type}</span><span>{result.country ?? "Đa quốc gia"}</span><span>{result.count} records</span></div>
    <div className="code-wrap"><div className="code-bar"><div className="dots"><i /><i /><i /></div><span>output.json</span><div><button onClick={copy}>{copied ? "Copied!" : "Copy JSON"}</button><button onClick={download}>Download</button></div></div><pre>{json}</pre></div>
  </section>;
}
