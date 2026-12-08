import { useRef } from "react";
import Child from "./child";
function Parent(){
    const mystate=useRef(null)
    return(
        <>
        <h3>parent</h3>
        <Child ref={mystate}/>
        <button onClick={()=>mystate.current.open()}>open</button>
        <button onClick={()=>mystate.current.close()}>close</button>
        </>
    )
}
export default Parent