import { useRef } from "react";
function Login(){
    const myref=useRef(null)
    function focus(){
        myref.current.focus()
    }
    return(
        <>
        <h3>login focus</h3>
        <input ref={myref} placeholder="user name"/>
        <button onClick={focus}>focus</button>
        </>
    )
}
export default Login