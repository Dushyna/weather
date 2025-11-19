import {configureStore} from "@reduxjs/toolkit";
import message from "../feature/message/messageSlice.js";
import weather from "../feature/weather/weatherSlice.js";

export const store = configureStore({
        reducer: {
            weather,
            message,
        }
    }
);