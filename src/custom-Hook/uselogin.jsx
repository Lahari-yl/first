import {useState} from "react";
function useLogin(){
    const[user,setuser]=useState(false)
    const login=()=>{
        setuser(true)
    }
    const logout=()=>{
        setuser(false)
    }
    return {user, login, logout};
}
export default useLogin;