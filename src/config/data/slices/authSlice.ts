import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { LoginRequestDTO, LoginResponseDTO } from "../../dtos/login.dto";
import { authService } from "../../services/auth.service";

interface AuthState {
    token: string | null;
    user: string | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    token: localStorage.getItem("token"),
    user: localStorage.getItem("user"),
    loading: false,
    error: null
};

export const login = createAsyncThunk("auth/login", async (data: LoginRequestDTO): Promise<LoginResponseDTO> => {
        const response = await authService.login(data);

        localStorage.setItem("token", response.data);
        localStorage.setItem("user", JSON.stringify(response.user));

        return response;
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(login.pending, (state) => {
            state.loading = true;
            state.error = null;
        });

        builder.addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.token = action.payload.data;
            state.user = JSON.stringify(action.payload.user);
        });

        builder.addCase(login.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message ?? "Erro ao realizar login.";
        });
    }
})

export default authSlice.reducer;