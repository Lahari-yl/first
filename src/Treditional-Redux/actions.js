import { Inc,Dec,Res } from "./action-type";
export const Increment=()=>{
    return {
        type:Inc
    }
}
export const Decrement=()=>{
    return{
        type:Dec
    }
}
export default Reset=()=>{
    return{
        type:Res
    }
}