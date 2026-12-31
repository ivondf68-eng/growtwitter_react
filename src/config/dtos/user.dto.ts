import type { Tweet } from "../../models/tweet.models";
import type { User } from "../../models/user.models";

export interface UserResponseDTO {
    code: number;
    message: string;
    data?: User & {
        tweets: Tweet[];
        isFollowing?: boolean;
    }
}