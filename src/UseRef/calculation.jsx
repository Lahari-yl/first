import { useMemo, useState } from "react";
function Count(){
    const[count,setcount]=useState(0)
    const[num,setnum]=useState(5)
    let inc=useMemo(()=>{
        return num*num
    },[num])
    return(
        <>
        <h2>count:{count}</h2>
        <h2>number:{num}</h2>
        <h2>square:{inc}</h2>
        <button onClick={()=>setcount(count+1)}>INC</button>
        <button onClick={()=>setnum(num+1)}>numinc</button>
        </>
    )
}
export default Count