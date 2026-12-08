import {useReducer} from "react";
function reducer(state, action){
    switch(action.type){
        case "deposite":
            return state+action.payload;
        case "withdraw":
            return state-action.payload;
        default:
            return state;
    }
}
function Bank(){
    const[balance, dispatch]=useReducer(reducer, 1000);
    return(
        <>
        <h3>balance:{balance}</h3>
        <button onClick={()=>dispatch({type:"deposite", payload:100})}>deposite</button>
        <button onClick={()=>dispatch({type:"withdraw", payload:100})}>withdraw</button>
        </>
    )
}
export default Bank;