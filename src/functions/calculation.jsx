import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "INC":
            return state+=1
        case "DEC":
            return state-=1
        case "MUL":
            return state*action.payload
        case "RESET":
            return state=0
    }

}
function Cal(){
    const[count,dispatch]=useReducer(reducer,10)
    return(
        <>
        <h3>count:{count}</h3>
        <button onClick={()=>dispatch({type:"INC"})}>INC</button>
        <button onClick={()=>dispatch({type:"DEC"})}>DEC</button>
        <button onClick={()=>dispatch({type:"MUL", payload:2})}>MUL 2</button>
        <button onClick={()=>dispatch({type:"RESET"})}>RESET</button>
        </>
    )
}
export default Cal