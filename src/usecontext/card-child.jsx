import usercontext from "./createcontext";
import { useContext } from "react";
function CChild(){
    const {count,setcount}=usercontext (useContext)
    return(
        <>
        <h3>child</h3>
        <button onClick={()=>setcount(count+1)}>INC</button>
        </>
    )
}
export default CChild