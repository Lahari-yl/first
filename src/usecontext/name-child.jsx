import usercontext from "./createcontext";
import { useContext } from "react";
function NChild(){
    const {name,setname}=useContext(usercontext)
    return(
        <>
        <h3>child component</h3>
        <h3>Name:{name}</h3>
        <button onClick={()=>setname("jony")}>changeName</button>
        </>
    )
}
export default NChild