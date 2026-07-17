"use client";

import { useState } from "react";
import EmptyState from "@/components/EmptyState";
import ErrorAlert from "@/components/ErrorAlert";
import GeneratorForm from "@/components/GeneratorForm";
import JsonOutput from "@/components/JsonOutput";
import LoadingState from "@/components/LoadingState";
import type { GenerateResponse } from "@/types/mock-data";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<GenerateResponse | null>(null);
  return <main>
    <header><div className="brand"><span className="logo">M</span><span>AI Mock Data Generator</span></div><span className="badge"><i /> GPT-5 Nano</span></header>
    <section className="hero"><span className="kicker">BUILT FOR DEVELOPERS &amp; TESTERS</span><h1>Mock data, <em>made intelligent.</em></h1><p>Sinh dữ liệu Customer, Product và Employee chuẩn schema bằng GPT-5 Nano — nhanh chóng, an toàn và sẵn sàng để test.</p></section>
    {error && <ErrorAlert message={error} />}
    <div className="workspace"><GeneratorForm loading={loading} onStart={() => { setLoading(true); setError(""); }} onSuccess={(data) => { setResult(data); setLoading(false); }} onError={(message) => { setError(message); setLoading(false); }} />{loading ? <LoadingState /> : result ? <JsonOutput result={result} onClear={() => setResult(null)} /> : <EmptyState />}</div>
    <footer><span>Powered by OpenAI</span><span>For development &amp; testing only</span></footer>
  </main>;
}
