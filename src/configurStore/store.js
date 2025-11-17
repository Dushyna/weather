import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {weatherReducer} from "../reducer/weatherReducer.js";
import {thunk} from "redux-thunk";
import {logger} from "redux-logger/src";

const initialState = {
    weather: {
        country: '',
        city: '',
        temp: 0,
        pressure: 0,
        sunset: null
    },
    message: 'Enter your city'

};

export const store = createStore(weatherReducer,
    initialState, applyMiddleware(thunk, logger));