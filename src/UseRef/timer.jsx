import { useState,useRef } from "react";
function Timer(){
    const[count,setcount]=useState(0)
    const mytimer=useRef(null)
    function start(){
        if(mytimer.current!==null)return
        mytimer.current=setInterval(() => {
            setcount(prev=>prev+1)
            
        }, 1000);
    }
    function stop(){
        clearInterval(mytimer.current)
        mytimer.current=null
    }
    function clear(){
        setcount(0)
    }
    return (
        <>
        <h3>timer:{count}</h3>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        <button onClick={clear}>clear</button>
        </>
    )
}
export default Timer