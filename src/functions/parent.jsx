import Child from "./child";
import {useState} from "react";
function Parent(){
    const[stu,setstu]=useState(null)
    function getdata(data){
        setstu(data)

    }
    return(
        <>
        <h2>parent</h2>
        <p>name:{stu?.name}</p>
        <Child senddata={getdata} />
        </>
    )
}
export default Parent