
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

interface CreateReplyDTO {
    idTweetPai: string;
    mensagem: string;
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

export const createTweet = createAsyncThunk(
    "tweets/createTweet",
    async (mensagem: string, { dispatch }) => {
        await tweetService.createTweet(mensagem);

        await dispatch(fetchTweets());

        return true;
    }
);

export const createReply = createAsyncThunk("tweets/createReply", async (data: CreateReplyDTO, { dispatch }) => {
        await tweetService.createReply(data.idTweetPai, data.mensagem);

        await dispatch(fetchTweets());

        return true;
    }
);

export const createLike = createAsyncThunk("tweets/createLike", async (idTweet: string, { dispatch }) => {
        await tweetService.createLike(idTweet);

        await dispatch(fetchTweets());

        return true;
    }
);

export const deleteLike = createAsyncThunk("tweets/deleteLike", async (idTweet: string, { dispatch }) => {
        await tweetService.deleteLike(idTweet);

        await dispatch(fetchTweets());

        return true;
    }
);

export const deleteTweet = createAsyncThunk("tweets/deleteTweet", async (idTweet: string, { dispatch }) => {
        await tweetService.deleteTweet(idTweet);

        await dispatch(fetchTweets());

        return true;
    }
);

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

        builder.addCase(createTweet.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(createTweet.fulfilled, (state) => {
            state.loading = false;
        });

        builder.addCase(createTweet.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao criar Tweet.";
        });

        builder.addCase(createReply.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
        });

        builder.addCase(createReply.fulfilled, (state) => {
            state.loading = false;
        });

        builder.addCase(createReply.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao criar resposta.";
        });

        builder.addCase(createLike.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(createLike.fulfilled, (state) => {
            state.loading = false;
        });

        builder.addCase(createLike.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao curtir o Tweet.";
        });

        builder.addCase(deleteLike.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(deleteLike.fulfilled, (state) => {
            state.loading = false;
        });

        builder.addCase(deleteLike.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao remover curtida.";
        });

        builder.addCase(deleteTweet.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(deleteTweet.fulfilled, (state) => {
            state.loading = false;
        });

        builder.addCase(deleteTweet.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao excluir tweet.";
        });
    }
});

export const { addTweet, removeTweet } = tweetSlice.actions;

export default tweetSlice.reducer;
