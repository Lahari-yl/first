import { configureStore } from "@reduxjs/toolkit";
import empslicer from "./empslicer"
const store=configureStore({
    reducer:{
        employee:empslicer
    }
})
export default store