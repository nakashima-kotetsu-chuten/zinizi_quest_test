'use client';

import { useCounterStore } from "@/store/counter"

export default function Home() {
    const count = useCounterStore((state) => state.count)
    const increase = useCounterStore((state) => state.increase)
    const decrease = useCounterStore((state) => state.decrease)
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
        </div>
    );
}
