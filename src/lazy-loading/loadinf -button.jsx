import {lazy,Suspense} from "react";
import { useState } from "react";
const Home=lazy(() => import("./home"));
const Contact=lazy(() => import("./contact"));
function Button(){
    const[page,setpage]=useState("home");
    return(
        <>
        <h1>Lazy loading</h1>
        <button onClick={()=>setpage("home")}>Home</button>
        <button onClick={()=>setpage("contact")}>Contact</button>
        <Suspense fallback={<h2>Loading...</h2>}>
        {page==="home" && <Home/>}
        {page==="contact" && <Contact/>}
        </Suspense>
        </>
    )
}
export default Button;
