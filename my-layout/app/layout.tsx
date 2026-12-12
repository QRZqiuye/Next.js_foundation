"use client"

import { useState } from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  const [inputText, setInputText] = useState("");

  return (
    <html lang="ko">
      <body className="bg-slate-100 min-h-screen flex flex-col m-0 font-sans">
        <nav className="bg-indigo-600 text-white p-6 shadow-md flex flex-col md:flex-row md:items-center">
          <div className="flex gap-6 font-semibold">
            <Link href="/" className="hover:text-indigo-200 transition">홈(Home)</Link>
            <Link href="/about" className="hover:text-indigo-200 transition">회사소개(About)</Link>
          </div>
        </nav>
        <div className="flex items-center gap-2">
          <span className="text-xs text-indigo-200 bg-indigo-800 px-2 py-1 rounded">Layout State</span>
          <input type="text" placeholder="여기에 글을 쓰고 페이지를 이동해 보세요" value={inputText} 
          onChange={(e) => setInputText(e.target.value)} 
          className="px-3 py-1.5 rounded-lg text-slate-800 bg-white border-none text-sm w-64" />
        </div>
        <main className="flex-1 p-8">
          {children}
        </main>
        <footer className="bg-slate-800 text-slate-400 text-center py-4 text-sm border-t border-slate-50">
          (c) 2026 Next.js 마스터 클래스
        </footer>
      </body>
    </html>
  );
}
