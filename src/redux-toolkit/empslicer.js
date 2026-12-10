import { createSlice } from "@reduxjs/toolkit";
const empslice=createSlice({
    name:"employee",
    initialState:{employes:[
        { id: 1, name: "John", salary: 25000 },
        { id: 2, name: "David", salary: 30000 }
    ]},
    reducers:{
        addemp:(state,action)=>{
            state.employes.push(action.payload)

        },
        delemp:(state,action)=>{
            state.employes=state.employes.filter(
                emp=>emp.id!==action.payload.id
            )
        },
        updateemp:(state,action)=>{
            const emp = state.employes.find(
                emp => emp.id === action.payload.id
            )
            if (emp) {
                emp.name = action.payload.name;
                emp.salary = action.payload.salary;
            }
        }

    }

}
)
export const {addemp,delemp,updateemp}=empslice.actions
export default empslice.reducer