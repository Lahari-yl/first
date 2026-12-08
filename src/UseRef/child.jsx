import { useRef,useImperativeHandle,forwardRef, useState } from "react";
const Child=forwardRef((props ,ref)=>{
    const[show,setshow]=useState(false)
    useImperativeHandle(ref,()=>({
        open(){
            setshow(true)
        },
        close(){
            setshow(false)
        }
    }))
    return(
        <>
        {show && <h3>welcome user</h3>}
        </>
    )
})
export default Child