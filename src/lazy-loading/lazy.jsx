import {lazy,Suspense} from "react";
const Home=lazy(() => import("./home"));
const Contact=lazy(() => import("./contact"));
function LazyLoading(){
    return(
        <>
        <h1>Lazy loading</h1>
        <Suspense fallback={<h2>Loading...</h2>}>
        <Home/>
        <Contact/>
        </Suspense>
        </>
    )
}
export default LazyLoading;