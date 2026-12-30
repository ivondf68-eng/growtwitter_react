import type { LoginRequestDTO, LoginResponseDTO } from "../dtos/login.dto";
import { api } from "./api.service";

class AuthService {
    public async login(data: LoginRequestDTO) {
        const response = await api.post<LoginResponseDTO>("/login", data);

        return response.data;
    }
}

export const authService = new AuthService();
