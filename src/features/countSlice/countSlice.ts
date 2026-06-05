import { RootState } from "@/store/store";
import { createSlice } from "@reduxjs/toolkit/react";

const initialValue ={
    value: 0
}
export const countSlice = createSlice(
    {
        name: 'count',
        initialState: initialValue,
        reducers: {
            increment: (state ) => {
                const incrementBy = 1 ;
                state.value += incrementBy;
            },
            decrement: (state , action ) => {
                const decrementBy = action.payload ;
                state.value -= decrementBy;
            },
            reset: (state) => {                state.value = 0;
            }   
            
        }
    }
)

export const {
    increment,
    decrement,
    
    reset
}= countSlice.actions;

export default countSlice.reducer;