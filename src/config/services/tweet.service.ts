import type { FeedDTO } from "../dtos/feed.dto";
import { api } from "./api.service";

class TweetService {
    public async listFeed() {
        const response = await api.get<FeedDTO>("/feed");

        return response.data;
    }

    public async createTweet(mensagem: string) {
        const response = await api.post("/tweets", { mensagem });
        
        return response.data;
    }

    public async createReply(idTweetPai: string, mensagem: string) {
        const response = await api.post(`/tweets/${idTweetPai}/replies`, {
            mensagem
        });

        return response.data;
    }

    public async createLike(idTweet: string) {
        const response = await api.post(`/tweets/${idTweet}/like`);

        return response.data;
    }

    public async deleteLike(idTweet: string) {
        const response = await api.delete(`/tweets/${idTweet}/like`);

        return response.data;
    }

    public async deleteTweet(idTweet: string) {
        const response = await api.delete(`/tweets/${idTweet}`);
        
        return response.data;
    }
}

export const tweetService = new TweetService();
