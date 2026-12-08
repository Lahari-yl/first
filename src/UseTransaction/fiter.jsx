
import { useState, useTransition } from "react";
function Filter() {
    const [search, setsearch] = useState("");
    const [res, setres] = useState("")
    const [isPending, startTransition] = useTransition()
    const stu = ["john", "devid", "kamal", "jonny"]
    const stufilter = stu.filter((student) =>
        student.toLowerCase().includes(res.toLowerCase())
    )
    function change(e) {
        const value = e.target.value
        setsearch(value)
        startTransition(() => {
            setres(value)
        })
    }
    return (
        <>
            <h3>Student Details</h3>
            <input
                value={search}
                onChange={change}
                placeholder="Search student"
            />
            {isPending && <h3>Loading.....</h3>}
            {stufilter.map((students) => (
                <p key={students}>{students}</p>
            ))}
        </>
    );
}

export default Filter;
