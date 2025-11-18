import {createSlice} from "@reduxjs/toolkit";
import {getWeather} from "../api/weatherActions.js";
import {setMessage} from "../message/messageSlice.js";
import {setWeatherInfo} from "../setweather/setWeatherInfoSlice.js";

const weatherSlice = createSlice({
    name: "gweather",
    initialState: {
        country: '',
        city: '',
        temp: 0,
        pressure: 0,
        sunset: null
    },
    reducers: {},
    extraReducers: builder => {
        builder
            // .addCase(getWeather.pending, ()=>setMessage('Loading...'))
            .addCase(getWeather.rejected, () => {
                setMessage('Enter correct city name');
                setWeatherInfo({})
            })
            .addCase(getWeather.fulfilled, (state, action) => {
                setWeatherInfo({
                    country: action.payload.sys.country,
                    city: action.payload.name,
                    temp: action.payload.main.temp,
                    pressure: action.payload.main.pressure,
                    sunset: new Date(action.payload.sys.sunset * 1000)
                });

                setMessage('');
            })
    },
})


// *******************
// fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
//     .then(res => res.json())
//     .then(data => {
//         dispatch(setWeatherInfo({
//             country: data.sys.country,
//             city: data.name,
//             temp: data.main.temp,
//             pressure: data.main.pressure,
//             sunset: new Date(data.sys.sunset * 1000)
//         }))
//         dispatch(setMessage(''))
//     })
//
//     .catch(error => {
//         console.log(error);
//         dispatch(setMessage('Enter correct city name'))
//         dispatch(setWeatherInfo({}))
//     });
//

export default weatherSlice.reducer;