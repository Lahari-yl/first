import CChild from "./card-child";
import usercontext from "./createcontext";
import { useState } from "react";
function CParent(){
    const [count,setcount]=useState(0)
    return (
        <>
        <h2>parent</h2>
        <usercontext.Provider value={[count,setcount]}>
            <CChild />
        </usercontext.Provider>
        </>
    )
}
export default CParent