import { useRef } from "react";
import Child1 from "./child-imperative";
function Parent1(){
    const myinput=useRef()
    return(
        <>
        <Child1 ref={myinput}/>
        <button onClick={()=>myinput.current.focus()}>Focus</button>
        <button onClick={()=>myinput.current.clear()}>clear</button>
        <button onClick={()=>myinput.current.show()}>show</button>
        </> 
    
    )
}
export default Parent1