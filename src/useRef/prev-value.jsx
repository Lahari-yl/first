import { useRef,useState,useEffect } from "react";
function Prev(){
    const [count,setcount]=useState(0)
    const myprev=useRef()
    useEffect(()=>{
        myprev.current=count
        console.log("click")
    },[count])
    return(
        <>
        <h3>count:{count}</h3>
        <h3>prevcount:{myprev.current}</h3>
        <button onClick={()=>setcount(count+1)}>Inc</button>
        </>
    )
}
export default Prev