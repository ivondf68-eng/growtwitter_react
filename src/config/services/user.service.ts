import type { UserResponseDTO } from "../dtos/user.dto";
import { api } from "./api.service";

class UserService {
    public async findById(idUser: string) {
        const response = await api.get<UserResponseDTO>(`/users/${idUser}`);
        
        return response.data;
    }
}

export const userService = new UserService();