import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./features/counterSlice"
// slices - creating features of a component
export const store = configureStore({
    reducer:{
        counter: counterReducer
    }
})