
export interface TweetUser {
    idUser: string;
    nome: string;
    img: string;
}

export interface TweetLike {
    idUser: string;
}

export interface TweetCount {
    likes: number;
    replies: number;
}

export interface Tweet {
    idTweet: string;
    mensagem: string;
    dtCriacao: string;
    dtAtualizacao: string;
    idUser: string;
    idTweetPai: string | null;

    user: TweetUser;
    likes: TweetLike[];
    _count: TweetCount;
    replies: Tweet[];
}
