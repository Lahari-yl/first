import {useState} from "react";
function Count(){
    const[count,setcount]=useState(0);
    return(
        <>
        <h3>count:{count}</h3>
        <button onClick={()=>setcount(count+1)}>INC</button>
        <button onClick={()=>setcount(count-1)}>DEC</button>
        </>
    )
}
export default Count;