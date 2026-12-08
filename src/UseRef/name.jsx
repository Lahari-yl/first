import { useState,useRef,useEffect } from "react";
function Name(){
    const[name,setname]=useState("john")
    const myname=useRef("")
    useEffect(()=>{
        myname.current=name
    },[name])
    return(
        <>
        <h3>current:{name}</h3>
        <h3>previous:{myname.current}</h3>
        <button onClick={()=>setname("devid")}>devid</button>
        <button onClick={ ()=>setname("kamal")}>kamal</button>
        </>
    )
}
export default Name