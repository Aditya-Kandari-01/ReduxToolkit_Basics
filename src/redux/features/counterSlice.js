import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name:'counter',
    initialState:{
        value:0
    },
    // functions here 
    reducers:{
        // actions to update the initialState value
        increment : (state)=>{
            state.value += 1;
        },
        decrement : (state)=>{
            state.value -= 1;
        },
        incrementByAmount : (state,actions) =>{
            state.value += actions.payload;
        }
    }
})

export const {increment,decrement,incrementByAmount} = counterSlice.actions;
export default counterSlice.reducer // basically the whole reducers 