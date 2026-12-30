import { configureStore } from "@reduxjs/toolkit";
import tweetReducer from "./slices/tweetSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
    reducer: {
        tweets: tweetReducer,
        auth: authReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
