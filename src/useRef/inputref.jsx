import { useRef } from "react";
function Input(){
    const myfocus=useRef(null)
    function action(){
        myfocus.current.focus()
    }
    function cleen(){
        myfocus.current.value=""
    }
    return(
        <>
        <h1>input focus</h1>
        <input ref={myfocus} type="text" placeholder="username"/>
        <button onClick={action}>click</button>
        <button onClick={cleen}>clear</button>
        </>
    )
}
export default Input