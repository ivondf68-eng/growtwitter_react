
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { Tweet } from "../../../models/tweet.models";
import type { FeedDTO } from "../../dtos/feed.dto";
import { tweetService } from "../../services/tweet.service";

interface TweetState {
    tweets: Tweet[];
    loading: boolean;
    error: string | null;
    message: string | null;
}

const initialState: TweetState = {
    tweets: [],
    loading: false,
    error: null,
    message: null
};

export const fetchTweets = createAsyncThunk("tweets/fetchTweets", async (): Promise<FeedDTO> => {
    const response = await tweetService.listFeed();

    return response;
});

const tweetSlice = createSlice({
    name: "tweets",
    initialState,

    reducers: {
        addTweet: (state, action: PayloadAction<Tweet>) => {
            state.tweets.unshift(action.payload);
        },

        removeTweet: (state, action: PayloadAction<string>) => {
            state.tweets = state.tweets.filter(
                tweet => tweet.idTweet !== action.payload
            );
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchTweets.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
        })

        builder.addCase(fetchTweets.fulfilled, (state, action) => {
            state.loading = false;
            state.tweets = action.payload.data ?? [];
            state.message = action.payload.message ?? null;
        })

        builder.addCase(fetchTweets.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao carregar o feed.";
        });
    }
});

export const { addTweet, removeTweet } = tweetSlice.actions;

export default tweetSlice.reducer;
