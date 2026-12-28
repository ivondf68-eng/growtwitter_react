
import { configureStore } from "@reduxjs/toolkit";
import tweetReducer from "./slices/tweetSlice"

export const store = configureStore({
    reducer: {
        tweets: tweetReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
