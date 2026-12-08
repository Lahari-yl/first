import {useState,useEffect} from "react";
function Api(){
    const[data,setdata]=useState([]);
    console.log(data)
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res=>res.json())
        .then(data=>setdata(data))
    },[])
    return(
        <>
    
        {data.map((item)=>(
            <div key={item.id}>
                <h3>Name:{item.title}</h3>
            </div>
        ))}
        </>
    )
}
export default Api;