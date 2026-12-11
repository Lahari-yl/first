import { useRef,useState } from "react";
function Timer(){
    const [count,setcount]=useState(0)
    const mytime=useRef(null)
    function start(){
        if(mytime.current!==null)return
        mytime.current=setInterval(() => {
            setcount(prev=>prev+1)
            
        },1000);
    }
    function stop(){
        clearInterval(mytime.current)
        mytime.current=null
    }
    function reset(){
        stop()
        setcount(0)
    }
    return(
        <>
        <h1>timer:{count}</h1>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        <button onClick={reset}>Reset</button>
        </>
    )
}
export default Timer