import {configureStore} from "@reduxjs/toolkit";
import gweather from "../feature/weather/weatherSlice.js";
import message from "../feature/message/messageSlice.js";
import weather from "../feature/setweather/setWeatherInfoSlice.js";

export const store = configureStore({
        reducer: {
            weather,
            message,
            gweather
        }
    }
);