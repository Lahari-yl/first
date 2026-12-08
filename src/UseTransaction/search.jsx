
import { useState, useTransition } from "react";
function SApp() {
    const [search, setSearch] = useState("")
    const [result, setResult] = useState("")
    const [isPending, startTransition] = useTransition()
    function handleChange(e) {
        const value = e.target.value
        setSearch(value)
        startTransition(() => {
            setResult(value);
        });
    }
    return (
        <div>
            <h2>Employee Search</h2>
            <input
                value={search}
                onChange={handleChange}
                placeholder="Enter employee name"
            />
            {isPending && <p>Updating results...</p>}
            <h3>Search Result: {result}</h3>
        </div>
    );
}
export default SApp;
