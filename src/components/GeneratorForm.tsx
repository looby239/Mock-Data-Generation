"use client";

import { FormEvent, useMemo, useState } from "react";
import type { DataType, GenerateResponse } from "@/types/mock-data";

interface Props {
  loading: boolean;
  onStart: () => void;
  onSuccess: (result: GenerateResponse) => void;
  onError: (message: string) => void;
}

export default function GeneratorForm({ loading, onStart, onSuccess, onError }: Props) {
  const [type, setType] = useState<DataType>("customer");
  const [count, setCount] = useState(10);
  const [country, setCountry] = useState("");
  const valid = useMemo(() => Number.isInteger(count) && count >= 1 && count <= 100, [count]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!valid || loading) return;
    onStart();
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, count, ...(country ? { country } : {}) }),
      });
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null || !("success" in result) || result.success !== true) {
        throw new Error("Request failed");
      }
      onSuccess(result as GenerateResponse);
    } catch {
      onError("Không thể sinh dữ liệu. Vui lòng kiểm tra thông tin và thử lại.");
    }
  }

  return (
    <form onSubmit={submit} className="panel form-panel">
      <div className="panel-heading"><span className="step"></span><div><h2>Thiết lập dữ liệu</h2><p>Chọn cấu trúc và phạm vi bạn cần.</p></div></div>
      <label>Data Type<select value={type} onChange={(e) => setType(e.target.value as DataType)}><option value="customer">Customer</option><option value="product">Product</option><option value="employee">Employee</option></select></label>
      <label>Count <span className="hint">1–100</span><input type="number" min="1" max="100" value={count} onChange={(e) => setCount(e.target.valueAsNumber)} aria-invalid={!valid} /></label>
      <label>Country <span className="hint">tùy chọn</span><select value={country} onChange={(e) => setCountry(e.target.value)}><option value="">Không chỉ định</option><option>Vietnam</option><option>United States</option><option>Japan</option><option>Singapore</option><option>Germany</option></select></label>
      <button className="generate" disabled={loading || !valid} type="submit">{loading ? <><span className="spinner" /> Generating...</> : <>Generate Mock Data <span>→</span></>}</button>
      <p className="privacy">Dữ liệu hoàn toàn hư cấu · Tối đa 100 bản ghi</p>
    </form>
  );
}
