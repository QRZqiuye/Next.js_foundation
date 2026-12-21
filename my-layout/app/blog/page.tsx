import Link from "next/link";

const posts = [
    {id: "1", title: "Next.js 강의", desc: "기초부터 배포까지 완벽가이드1"},
    {id: "2", title: "CSS 강의", desc: "기초부터 배포까지 완벽가이드2"},
    {id: "3", title: "서버 컨포넌트 강의", desc: "기초부터 배포까지 완벽가이드3"}
];

export default function BlogListPage() {
    return (
        <div className="max-w-2xl max-auto mt-10 p-4">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-6 border-b pb-4">
                최신 블로그 글 목록
            </h1>
            <div className="space-y-4">
                {
                    posts.map((post) => (
                        <div key={post.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover: shadow-md transition">
                            <h2 className="text-xl font-bold text-slate-800 mb-1">
                                {post.title}
                            </h2>
                            <p className="text-slate-500 text-sm mb-4">
                                {post.desc}
                            </p>
                            <Link href={`/blog/${post.id}`} 
                            className="inline-flex item-center text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                                자세히 보기
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}