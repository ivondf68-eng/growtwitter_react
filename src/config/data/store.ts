import { configureStore } from "@reduxjs/toolkit";
import tweetReducer from "./slices/tweetSlice";
import userReducer from "./slices/userSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
    reducer: {
        tweets: tweetReducer,
        auth: authReducer,
        user: userReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
