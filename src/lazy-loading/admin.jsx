import {useState} from "react";
import {lazy,Suspense} from "react";
const Home = lazy(()=>import("./home"));
const Contact = lazy(()=>import("./contact"));
function Admin(){
    const[display,setdisplay] = useState(false);
    const[contact,setcontact] = useState(false);
    return(
        <>
        <h1>welcome to the Admin Page</h1>
        <button onClick={()=>setdisplay(true)}>open home</button>
        <button onClick={()=>setdisplay(false)}>close home</button>
        {display && <Suspense fallback={<h1>Loading Home...</h1>}>
            <Home/>
        </Suspense>}
        <button onClick={()=>setcontact(true)}>open contact</button>
        <button onClick={()=>setcontact(false)}>close contact</button>
        {contact && <Suspense fallback={<h1>Loading Contact...</h1>}>
            <Contact/>
        </Suspense>}
        </>
    )
}
export default Admin;