
import { Inc,Dec,Res } from "./action-type";
const initial={count:0}
function Reducer(state=initial,action){
    switch(action.type){
        case Inc:
            return{
                ...state,
                count:state.count+1
            }
        case Dec:
            return{
                ...state,
                count:state.count-1
            }
        case Res:
            return{
                ...state,
                count:0
            }
        default :
        return state
    }
}
export default Reducer