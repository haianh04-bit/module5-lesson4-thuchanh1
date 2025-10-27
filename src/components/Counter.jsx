import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        const newCount = count + 1;
        setCount(newCount);
    };
    return (
        <div>
            <h2>Giá trị: {count}</h2>
            <button onClick={handleClick}>Tăng giá trị</button>
        </div>
    );
}
export default Counter;            