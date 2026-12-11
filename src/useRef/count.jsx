import { useRef } from "react";
function Count(){
    const mycount=useRef(0)
    function Inc(){
        mycount.current=mycount.current+1
        console.log("Inc click")
    }
    function Dec(){
        mycount.current-=1
        console.log("Dec click")
    }
    return(
        <>
        <h3>count:{mycount.current}</h3>
        <button onClick={Inc}>Inc</button>
        <button onClick={Dec}>Dec</button>
        </>
    )
}
export default Count