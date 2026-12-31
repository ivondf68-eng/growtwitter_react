
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { Tweet } from "../../../models/tweet.models";
import type { UserResponseDTO } from "../../dtos/user.dto";
import { userService } from "../../services/user.service";
import type { User } from "../../../models/user.models";

interface UserState {
    user: User | null;
    tweets: Tweet[];
    loading: boolean;
    error: string | null;
    message: string | null;
}

const initialState: UserState = {
    user: null,
    tweets: [],
    loading: false,
    error: null,
    message: null
};

export const fetchUserById = createAsyncThunk("user/fetchUserById", async (idUser: string): Promise<UserResponseDTO> => {
        const response = await userService.findById(idUser);

        return response;
    }
);

const userSlice = createSlice({
    name: "user",
    initialState,

    reducers: {
        filterUserTweets: (state, action: PayloadAction<Tweet[]>) => {
            state.tweets = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchUserById.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.message = null;
            state.user = null;
            state.tweets = [];
        });

        builder.addCase(fetchUserById.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload.data ?? null;
            state.tweets = action.payload.data?.tweets ?? [];
            state.message = action.payload.message ?? null;
        });

        builder.addCase(fetchUserById.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao carregar o perfil do usuário.";
        });
    }
});

export default userSlice.reducer;