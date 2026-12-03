import {useState, useEffect} from "react";
function useAPI(){
    const[user,setuser]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>setuser(data))
    },[])
    return user;
}
export default useAPI;