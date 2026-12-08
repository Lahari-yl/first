import { useReducer } from "react";
const initialstate={
        name:"john",
        age:32
    }
function reducer(state,action){
    switch(action.type){
        case "name":
            return {
                ...state,
                name:action.payload
            }
        case "age":
            return{
                ...state,age:action.payload
            }
        default:
            return state
    }

}
function Emp(){
    const[state,dispatch]=useReducer(reducer,initialstate)
    return(
        <>
        <h3>Employee details</h3>
        <h3>Name:{state.name}</h3>
        <h3>Age:{state.age}</h3>
        <button onClick={()=>dispatch({type:"name",payload:"kamal"})}>Name</button>
        <button onClick={()=>dispatch({type:"age",payload:43})}>Age</button>
        </>
    )
}
export default Emp