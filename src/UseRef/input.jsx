import { useRef } from "react";
function Input(){
    const input=useRef(null)
    function focusinput(){
        input.current.focus()
    }
    return(
        <><h2>inputRef</h2>
        <input ref={input} placeholder="enter name"/>
        <button onClick={focusinput}>focus</button>
        </>
    )

}
export default Input