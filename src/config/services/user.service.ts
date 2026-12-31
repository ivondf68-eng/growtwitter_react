import type { UserResponseDTO } from "../dtos/user.dto";
import { api } from "./api.service";

class UserService {
    public async findById(idUser: string) {
        const response = await api.get<UserResponseDTO>(`/users/${idUser}`);
        
        return response.data;
    }

    public async createFollow(idSeguido: string) {
        const response = await api.post(`/users/${idSeguido}/follow`);

        return response.data;
    }

    public async deleteFollow(idSeguido: string) {
        const response = await api.delete(`/users/${idSeguido}/follow`);

        return response.data;
    }
}

export const userService = new UserService();