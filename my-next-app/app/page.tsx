import Link from 'next/link';
import Image from 'next/image';
import imgPic from '@/public/img.jpg';

export default function Home() {
  return (
    <div>
      <h1>홈페이지</h1>
      <nav>
        <Link href="/about">회사 소개로 가기</Link>
        <br />
        <Link href="/contact">회사 연락처로 가기</Link>
      </nav>
      <div className="p-10">
        <h1 className="text-5xl font-extrabold text-indigo-500 tracking-tight">
          Next.js-Tailwind v4
        </h1>
        <p className="mt-4 text-lg text-state-600">
          설정파일이 없이 바로 적용 됩니다.
        </p>
        <button className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-indigo-700 active:scale-90 transition-all">
          시작하기
        </button>
        <p className='text-brand'>안녕하세요 </p>
      </div>
      <div>
        <h1>사진입니다.</h1>
        <div className="overflow-hidden rounded-2xl shadow-xl w-fit">
          <Image 
          src={imgPic} 
          alt='돌고래' 
          width={500} 
          height={500} 
          placeholder='blur' 
          />
        </div>
      </div>
    </div>
  )
}