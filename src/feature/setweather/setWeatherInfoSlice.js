import {createSlice} from "@reduxjs/toolkit";

const setWeatherInfoSlice = createSlice({
name: "weather",
    initialState:{
        country: '',
        city: '',
        temp: 0,
        pressure: 0,
        sunset: null
    },
    reducers: {
    setWeatherInfo: (state, action) => action.payload,
    }
})
export const {setWeatherInfo} = setWeatherInfoSlice.actions;
export default setWeatherInfoSlice.reducer;