import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "INC":
            return state + 1
        case "DEC":
            return state - 1
        case "RESET":
            return state=0
    }
}
function Count(){
    const[count,dispatch]=useReducer(reducer,0)
    return (
        <>
        <h3>counter :{count}</h3>
        <button onClick={()=>dispatch({type:"INC"})} style={{backgroundColor:"green"}}>INC</button>
        <button onClick={ ()=>dispatch({type:"DEC"})} style={{backgroundColor:"red"}}>DEC</button>
        <button onClick={()=>dispatch({type:"RESET"})} style={{backgroundColor:"yellow"}}>RESET</button>
        </>
    )
}
export default Count