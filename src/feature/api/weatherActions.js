import {createAsyncThunk} from "@reduxjs/toolkit";
import {api_key, base_url} from "../../utils/constans.js";

export const getWeather=createAsyncThunk(
    'weather/fetch',
    async (city)=>{
       const response=await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`,{})
        const data = await response.json();
        return data;
    })

//*****************
// export const getWeather = city => {
//     return dispatch => {
//         fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//             .then(res => res.json())
//             .then(data => {
//                 dispatch(setWeatherInfo({
//                     country: data.sys.country,
//                     city: data.name,
//                     temp: data.main.temp,
//                     pressure: data.main.pressure,
//                     sunset: new Date(data.sys.sunset * 1000)
//                 }))
//                 dispatch(setMessage(''))
//             })
//
//             .catch(error => {
//                 console.log(error);
//                 dispatch(setMessage('Enter correct city name'))
//                 dispatch(setWeatherInfo({}))
//             });
//
//
