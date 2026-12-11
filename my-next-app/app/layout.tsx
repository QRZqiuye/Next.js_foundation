import Link from 'next/link';
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang='ko'>
      <body>
        {/* 여기에 공통 메뉴를 만듭니다. */}
        <nav style={{padding: "20px", borderBottom: "1px solid #ccc"}}>
          <Link href="/">HOME</Link> | 
          <Link href="/about" style={{marginLeft: "10px"}}>회사 소개</Link>
        </nav>
        <main>
          { children }
        </main>
        <footer style={{marginTop: "50px", color: "gray"}}>
          (c) 2026 company
        </footer>
      </body>
    </html>
  );
}
