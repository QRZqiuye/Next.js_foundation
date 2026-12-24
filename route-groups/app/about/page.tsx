import styles from './about.module.css';

export default function AboutPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>회사 소개 페이지</h1>
            <p className="text-slate-500 mt-2">
                이 컨포넌트의 스타일은 오직 이 안에서만 안전하게 숨 쉬고 있습니다.
            </p>
        </div>
    );
}