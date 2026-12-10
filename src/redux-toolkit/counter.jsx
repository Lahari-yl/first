import { useSelector,useDispatch } from "react-redux";
import { increment,decrement,reset,incrementval } from "./createslicer"
function Count(){
    const count=useSelector(
        state=>state.counter.count
    )
    const dispatch=useDispatch()
    return(
        <>
        <h3>counter:{count}</h3>
        <button onClick={()=>dispatch(increment())}>Inc</button>
        <button onClick={()=>dispatch(decrement())}>Dec</button>
        <button onClick={()=>dispatch(reset())}>Reset</button>
        <button onClick={()=>dispatch(incrementval(5))}>INC 5</button>
        </>
    )
}
export default Count