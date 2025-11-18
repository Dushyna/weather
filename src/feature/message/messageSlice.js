import {createSlice} from "@reduxjs/toolkit";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter your city',
    reducers: {
        setMessage: (state, action) => action.payload,

    }
})
export const {setMessage} = messageSlice.actions;
export default messageSlice.reducer;