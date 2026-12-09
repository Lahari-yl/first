import { useRef } from "react";
import Child from "./child";
function Parent(){
    const myref=useRef()
    function change(){
        myref.current.focus()
    }
    return(
        <>
        <h3>parent component</h3>
        <Child ref={myref}/>
        <button onClick={change}>change</button>
        </>
    )
}
export default Parent