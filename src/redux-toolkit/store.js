import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./createslicer"
const store = configureStore({
    reducer: {
        counter: counterReducer
    }
})
export default store;