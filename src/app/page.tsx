"use client";

import { useState } from "react";

const TONES = ["Professional & Warm", "Casual & Friendly", "Bold & Direct", "Storytelling", "Analytical & Data-Driven"];

export default function Home() {
  const [form, setForm] = useState({
    prospect: "",
    product: "",
    pain: "",
    goal: "",
    tone: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generate = async () => {
    if (!form.prospect.trim() || !form.product.trim()) {
      setError("Please enter the prospect and your product.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result);
    } catch {
      setError("Failed to connect to the email generation service.");
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatResult = (text: string) =>
    text
      .replace(/## ✉️ Email 1/g, '<h2 style="color:#1d4ed8;font-weight:800;font-size:1rem;margin-top:24px;margin-bottom:14px;padding-bottom:6px;border-bottom:2px solid #dbeafe">✉️ Email 1</h2>')
      .replace(/## ✉️ Email 2/g, '<h2 style="color:#15803d;font-weight:800;font-size:1rem;margin-top:24px;margin-bottom:14px;padding-bottom:6px;border-bottom:2px solid #dcfce7">✉️ Email 2</h2>')
      .replace(/## ✉️ Email 3/g, '<h2 style="color:#7c3aed;font-weight:800;font-size:1rem;margin-top:24px;margin-bottom:14px;padding-bottom:6px;border-bottom:2px solid #ede9fe">✉️ Email 3</h2>')
      .replace(/\*\*(Subject|Opening line|Email body|CTA|Sign-off)\*\*/g, '<strong style="color:#1e40af;font-size:0.8rem">$1:</strong>')
      .replace(/\n/g, '<br/>');

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📧</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">AI Cold Email Generator</h1>
            <p className="text-xs text-gray-400">Personalized cold emails that actually get replies · Powered by DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10 space-y-1">
          <h2 className="text-4xl font-extrabold text-gray-900">Write cold emails that get replies 📧</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            Tell us about your prospect and product — get 3 personalized cold email variants with subject lines and CTAs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 space-y-5">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Your Prospect</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Prospect Name / Company *</label>
              <textarea name="prospect" value={form.prospect} onChange={handleChange}
                placeholder="e.g. Sarah Chen, VP of Marketing at Notion. She's been struggling with content scaling..."
                rows={3}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent resize-none transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your Product / Service *</label>
              <textarea name="product" value={form.product} onChange={handleChange}
                placeholder="e.g. An AI writing tool that helps content teams produce 3x more articles per week..."
                rows={3}
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent resize-none transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Their Pain Point</label>
              <input type="text" name="pain" value={form.pain} onChange={handleChange}
                placeholder="e.g. Team burning out from manual content production"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Campaign Goal</label>
              <input type="text" name="goal" value={form.goal} onChange={handleChange}
                placeholder="e.g. Book a 15-min demo call"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Tone</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {TONES.map((t) => (
                  <button key={t} onClick={() => setForm((p) => ({ ...p, tone: p.tone === t ? "" : t }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${form.tone === t ? "bg-slate-700 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? (
                <span><span className="animate-spin">⚙️</span> Writing your emails...</span>
              ) : (
                <span>📧 Generate Cold Emails</span>
              )}
            </button>

            {error && <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">{error}</div>}
          </div>

          {/* Output */}
          <div>
            {result ? (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden h-full">
                <div className="bg-gradient-to-r from-slate-600 to-slate-700 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">📧 Your Cold Emails</h3>
                  <button onClick={copyResult}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto max-h-[70vh]">
                  <div className="text-gray-700 text-sm" style={{ fontSize: "0.88rem", lineHeight: "1.85" }}
                    dangerouslySetInnerHTML={{ __html: formatResult(result) }} />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">📧</span>
                <p className="text-base font-medium text-gray-500">No emails yet</p>
                <p className="text-xs text-gray-400 mt-1">Enter your prospect and click Generate</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-10 pb-4">AI Cold Email Generator · {new Date().getFullYear()} · Personalize further before sending</p>
      </div>
    </main>
  );
}
