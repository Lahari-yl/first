import useLogin from "./uselogin";
function Login(){
    const[user,login,logout]=useLogin();
    return(
        <>
        {user?(<><p>welcome to user</p> <button onClick={logout}>logout</button></>):
        (<><p>please login</p> <button onClick={login}>login</button></>)}
        </>
    )
}
export default Login;