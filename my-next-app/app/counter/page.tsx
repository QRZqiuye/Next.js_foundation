"use client";
import { useState } from 'react';

export default function CounterPage() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            클릭 횟수: {count}♥️{/* window + ; 은 기호*/}
        </button>
    )
}