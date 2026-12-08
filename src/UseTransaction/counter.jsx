import { useState,useTransition } from "react";
function Count(){
    const [count,setcount]=useState(0)
const [isPending,startTransaction]=useTransition()
    function handle(){
        startTransaction(()=>{
            setcount(count+1)
        })
    }
    return (
        <>
        <h1>count:{count}
        </h1>
        <button onClick={handle}>INC</button>
        {isPending && <p>updating...</p>}
        </>
    )
}
export default Count