import { useContext } from "react";
import usercontext from "./createcontext";
function Child(){
    const user=useContext(usercontext)
    return(
        <>
        <h2>child component</h2>
        <h2>Name:{user.name}</h2>
        <h2>Age:{user.age}</h2>
        <h3>City:{user.city}</h3>
        </>
    )
}
export default Child