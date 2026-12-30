import type { User } from "../../models/user.models";

export interface LoginRequestDTO {
    email: string;
    senha: string;
}

export interface LoginResponseDTO {
    code: number;
    message: string;
    data: string;
    user: User;
}
