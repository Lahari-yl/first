import { useState,useMemo } from "react";
function Marks(){
    const[count,setcount]=useState(0)
    const[marks,setmarks]=useState(50)
    const total=useMemo(()=>{
        console.log(marks)
        return marks*2
    },[marks])
    return(
        <>
        <h2>count:{count}</h2>
        <h2>marks:{total}</h2>
        <button onClick={()=>setcount(count+1)}>count INC</button>
        <button onClick={()=>setmarks(marks+1)}>Marks INC</button>
        </>
    )
}
export default Marks