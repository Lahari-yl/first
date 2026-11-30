import { useState } from "react";
import usercontext from "./createcontext";
import NChild from "./name-child";
function NParent(){
    const [name,setname]=useState("kamal")
    return(
        <>
        <h3>parentName</h3>
        <usercontext.Provider value={{name,setname}}>
            <NChild />
        </usercontext.Provider>
        </>
    )

}
export default NParent