import type { Tweet } from "../../models/tweet.models";

export interface FeedDTO {
    code: number;
    message?: string;
    data?: Tweet[];
}
