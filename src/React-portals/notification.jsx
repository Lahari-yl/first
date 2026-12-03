import {useState} from "react";
import {createPortal} from "react-dom";
function Notify({message}){
    return createPortal(
        <div className="notify">
            {message}
        </div>
    ,document.getElementById("portal-root"))
}
function NApp(){
    const[show,setshow]=useState(false)
    const[name,setname]=useState("")
    function addemp(){
        setname("john")
        setshow(true)
        setTimeout(()=>{
            setshow(false)
        },3000)
    }
    return(
        <div>
            <h1>Employee:{name}</h1>
            <button onClick={addemp}>Add Employee</button>
            {show && <Notify message={` ${name} added successfully`} />}
        </div>
    )
}
export default NApp;