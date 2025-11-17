import {SET_WEATHER_INFO} from "../actions/weatherAction.js";
import {SET_MESSAGE} from "../actions/messageAction.js";

export const weatherReducer = (state = [], action) => {
    switch (action.type) {
        case SET_WEATHER_INFO:
            return {...state, weather: action.payload};
        case SET_MESSAGE:
            return {...state, message: action.payload};
        default:
            return state;
    }
}