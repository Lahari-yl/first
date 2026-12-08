import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "add":
            return state+=action.payload 
        case "del":
            return state-=action.payload 
        case "reset":
            return state
    }
}
function Marks(){
    const[marks,dispatch]=useReducer(reducer,50)
    return(
        <>
        <h3>student marks:{marks}</h3>
        <button onClick={()=>dispatch({type:"add",payload:10})}>add</button>
        <button onClick={()=>dispatch({type:"del",payload:5})}>del</button>
        <button onClick={ ()=>dispatch({type:"reset"})}>reset</button>
        </>
    )
}
export default Marks