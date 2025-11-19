import {createSlice} from "@reduxjs/toolkit";
import {getWeather} from "../api/weatherActions.js";

const weatherSlice = createSlice({
    name: "weather",
    initialState: {cod:'200'},
    reducers: {},
    extraReducers: builder => {
        builder
            // .addCase(getWeather.pending, ()=>setMessage('Loading...'))
            .addCase(getWeather.rejected, () => {
                console.log("Error while getting weather slice");
            })
            .addCase(getWeather.fulfilled, (state, action) => {
                console.log(action.payload);
                if (action.payload.cod === 200) {
                    return {
                        cod: action.payload.cod,
                        country: action.payload.sys.country,
                        city: action.payload.name,
                        temp: action.payload.main.temp,
                        pressure: action.payload.main.pressure,
                          sunset: action.payload.sys.sunset * 1000
                    }
                } else return {cod: action.payload.cod};
            })
    },
})


export const {setWeather} = weatherSlice.actions;

export default weatherSlice.reducer;