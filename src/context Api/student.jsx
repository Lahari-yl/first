import Mycontext from "./mycontext";
import Parent from "./parent";
import { useContext } from "react";
function Stu(){
    const stu=useContext(Mycontext)
    return(
        <>
        <h2>student details:</h2>
        <h3>name:{stu.name}</h3>
        <h3>branch:{stu.branch}</h3>
        </>
    )
}
export default Stu