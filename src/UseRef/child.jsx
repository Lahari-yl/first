import { forwardRef } from "react";
const Child=forwardRef((props,ref)=>{
    return(
        <>
        <input type="text" ref={ref} placeholder="name"/></>
    )
})
export default Child