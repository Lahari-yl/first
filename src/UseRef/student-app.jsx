
import { useState, useMemo, useCallback } from "react";
import Student from "./student";
function SApp(){
    const [count, setCount] = useState(0);
    const marks = [80, 90, 70, 60, 100];
    const average = useMemo(() => {
        console.log("Calculating Average")
        const total = marks.reduce((a, b) => a + b, 0)
        return total / marks.length;
    }, [marks])
    const handleClick = useCallback(() => {
        console.log("Student Button Clicked");
    }, [])
    return (
        <>
            <h1>Parent Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            <Student
                average={average}
                handleClick={handleClick}
            />
        </>
    );
}
export default SApp;
