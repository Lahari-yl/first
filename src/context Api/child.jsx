import { useContext } from "react"
import Mycontext from "./mycontext"

function Child(){
    const emp=useContext(Mycontext)
    return(
        <>
        <h3>child component</h3>
        <h3>name:{emp.name}</h3>
        <h3>age:{emp.age}</h3>
        </>
    )
}
export default Child