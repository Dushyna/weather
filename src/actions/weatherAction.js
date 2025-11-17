import {api_key, base_url} from "../utils/constans.js";
import {setMessage} from "./messageAction.js";

export const SET_WEATHER_INFO='SET_WEATHER_INFO';

export const setWeatherInfo = weather =>({
    type: 'SET_WEATHER_INFO',
    payload: weather
})

 export const getWeather = city => {
     return dispatch => {
         fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
             .then(res => res.json())
             .then(data => {
               dispatch(setWeatherInfo({
                     country: data.sys.country,
                     city: data.name,
                     temp: data.main.temp,
                     pressure: data.main.pressure,
                     sunset: new Date(data.sys.sunset * 1000)
                 }))
                 dispatch(setMessage(''))
             })

             .catch(error => {
                 console.log(error);
                 dispatch(setMessage('Enter correct city name'))
                dispatch(setWeatherInfo({}))
             });
     }
 }