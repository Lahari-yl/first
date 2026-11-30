import usercontext from "./createcontext";
import Child from "./child";
function Parent(){
    const user={
        name:"john",
        age:23,
        city:"hyd"
    }
    return(
        <><div style={{backgroundColor:"pink",color:"blue",border:"3PX solid black"}}>
        <h2>Parent component</h2>
        <usercontext.Provider value={user}>
            <Child/>
        </usercontext.Provider>
        </div>
        </>
    )
}
export default Parent