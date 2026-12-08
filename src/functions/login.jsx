import {useState} from "react";
function Login(){
    const[login,setlogin]=useState(false);
    return(
        <>
        <h3>user login page</h3>
        <button onClick={()=>setlogin(true)}>Login</button>
        <button onClick={()=>setlogin(false)}>Logout</button>
        {login ? <h4>welcome to the use</h4> :<h4> please login</h4>}
        </>
    )
}
export default Login;