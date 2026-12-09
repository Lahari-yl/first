import { useRef,useImperativeHandle,forwardRef } from "react";
const Child1=forwardRef((props,ref)=>{
    const myref=useRef()
    useImperativeHandle(ref,()=>{
        return{
            focus(){
                myref.current.focus()
            },
            clear(){
                myref.current.value=""
            },
            show(){
                alert("hello")
            }
        }
    },[])
    return(
        <>
        <input  type="text" ref={myref} placeholder="user name" />
        </>
    )
})
export default Child1