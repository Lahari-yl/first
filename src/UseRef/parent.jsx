import Child from "./child";
import { useState,useCallback } from "react";
function Parent(){
    const[count,setcount]=useState(0)
    const handleclick=(()=>{
        console.log("hello click")
    },[])
    return(
        <>
        <h2>parent count:{count}</h2>
        <button onClick={()=>setcount(count+1)}>INC</button>
        <Child handleclick={handleclick} />
        </>
    )
}
export default Parent