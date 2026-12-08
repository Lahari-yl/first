import { useRef } from "react";
function First(){
    const myref=useRef(10)
    return(
        <>
        <h3>value:{myref.current}</h3>
        </>
    )
}
export default First