import {lazy,Suspense} from "react";
import {useState} from "react";
const Admin = lazy(()=>import("./admin"));
function User(){
    const [show,setshow] = useState(false);
    return(
        <>
        <h1>User Page</h1>
        <button onClick={()=>setshow(true)}>open admin</button>
        <button onClick={()=>setshow(false)}>close admin</button>
        {show && <Suspense fallback={<h1>Loading...</h1>}>
            <Admin/>
        </Suspense>}
        </>
    )
}
export default User;