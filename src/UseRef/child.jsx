import { useState } from "react";
function Child({handleclick}){
    return(
        <>
        <h2>child component</h2>
        <button onClick={handleclick}>click</button>
        </>
    )
}
export default React.memo(Child)