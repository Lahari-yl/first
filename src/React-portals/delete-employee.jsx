import {useState} from "react";
import {createPortal} from "react-dom";
function Delete({yes, no}){
    return createPortal(<div>
        <h3>sure you want to delete</h3>
        <button onClick={yes}>Yes</button>
        <button onClick={no}>No</button>
    </div>
    ,document.getElementById("portal-root"),
    )
}
function DApp(){
    const[emp,setemp]=useState("john")
    const[del,setdel]=useState(false)
    return(
        <div>
            <h1>Employee:{emp}</h1>
            <button onClick={()=>setdel(true)}>Delete</button>
            {del && <Delete yes={()=>setemp("")} no={()=>setdel(false)}/>}
        </div>
    )
}
export default DApp;