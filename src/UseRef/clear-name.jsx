import { useRef } from "react";
function Clear(){
    const myname=useRef(null)
    function cleen(){
        myname.current.value=""
    }
    return(
        <>
        <input ref={myname} placeholder="username"/>
        <button onClick={cleen}>clear</button>
        </>
    )
}
export default Clear