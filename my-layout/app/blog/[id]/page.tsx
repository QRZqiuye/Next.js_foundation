import Link from "next/link";

export default async function BlogDatailPage({
    params,
}: Readonly<{
    params: Promise<{ id: string }>;
}>) {
    const resolvedParams = await params;
    
    return (
        <div className="max-w-md max-auto mt-10 p-6 bg-white rounded-2xl shadow-md border border-slate-100">
            <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-md mb-3">
                블로그 상세 페이지 
            </div>
            <h1 className="text-2xl font-extrabold text-slate-800 mb-2">
                {resolvedParams.id}번 글을 읽고 계십니다.
            </h1>
            <p className="text-slate-500 text-sm">
                주소창의 숫자를 다른 글자나 숫자로 바꿔 보세요.
                화면의 숫자가 실시간으로 변하는 것을 볼수 있습니다.
            </p>
            <Link href="/blog" className="inline-block bg-slate-100 text-slate-600 px-5 py-2 rounded-xl text-sm font-medium hover:bg-slate-200 transition">
            목록으로 돌아 가기
            </Link>
        </div>
    );
}