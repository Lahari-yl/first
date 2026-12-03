import {createPortal} from "react-dom";
import {useState} from "react";
function Popup({closepopup}){
    return createPortal(
        <div>
        <h3>popup content</h3>
        <button onClick={closepopup}>Close Popup</button>
        </div>,
        document.getElementById("popup-root")
    )
}
function PApp(){
    const[showpopup,setshowpopup]=useState(false);
    return(
        <>
        <h2>React Portal Example</h2>
        <button onClick={()=>setshowpopup(true)}>Show Popup</button>
        {showpopup && <Popup closepopup={()=>setshowpopup(false)}/>}
        </>
    )
}
export default PApp;