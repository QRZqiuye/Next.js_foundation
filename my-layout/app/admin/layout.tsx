import Link from "next/link";

export default function AdminLayout({ children }: LayoutProps<"/">) {

  return (
    <div className="flex min-h-125 gap-6 bg-slate-6 p-6 rounded-2xl border border-slate-200">
      {/* 관리자 전용 왼쪽 사이드바 메뉴 */}
        <aside className="w-48 bg-white p-4 rounded-xl shadow-sm flex-col gap-2">
          <div className="font-bold text-slate-400 text-xs px-2 mb-2">ADMIN MENU</div>
          <Link href="/admin" className="p-2 rounded-lg text-sm font-medium transition hover:bg-indigo-50">
            대시보드 홈
          </Link>
          <Link href="/admin/users" className="p-2 rounded-lg text-sm font-medium transition hover:bg-indigo-50">
            회원관리
          </Link>
        </aside>
      {/* 관리자 본문 내용이 렌더링 될 내용 */}
      <main className="flex-1 bg-white p-6 rounded-xl shadow-sm">
        {children}
      </main>
    </div>
  );
}
