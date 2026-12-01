import { useState } from "react";
import { createPortal } from "react-dom";
function Portal(){
    const[show,setshow]=useState(false)
    return(
        <>
        <h2>React portal</h2>
        <button onClick={ ()=>setshow(true)}>Show</button>
        <button onClick={()=>setshow(false)}>hide</button>
        {show && createPortal(
            <div>
                <h3 style={{color:"green"}}>portal message</h3>
                <button onClick={()=>setshow(false)}>hode popup</button>
            </div>,
            document.getElementById("portal-root")
        )}
        </>
    )
}
export default Portal