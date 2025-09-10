"use client";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-white p-6">
      {/* Top-left client indicator */}
      <h2 className="absolute top-4 left-4 text-lg font-semibold text-slate-900">
        Client is running ✅
      </h2>
    </main>
  );
}
