import { PostType } from "../model/post.js";
import { HttpError } from "../errorHandler/HttpError.js";
import { UserServiceEmbedded } from "./UserServiceEmbedded.js";
import { IPostService } from "./IPostService.js";

export class PostService implements IPostService {
    private posts: PostType[] = [];

    constructor(private userService: UserServiceEmbedded) {}

    getAllPosts(): PostType[] {
        return [...this.posts];
    }

    getPostById(postId: string): PostType {
        const post = this.posts.find(p => p.id === postId);
        if (!post) throw new HttpError(404, "Post not found");
        return post;
    }

    addPost(post: PostType): boolean {
        const user = this.userService.getUserById(+post.userId);
        if (!user) throw new HttpError(400, "User does not exist");
        this.posts.push(post);
        return true;
    }

    deletePost(postId: string): PostType {
        const index = this.posts.findIndex(p => p.id === postId);
        if (index === -1) throw new HttpError(404, "Post not found");
        return this.posts.splice(index, 1)[0];
    }

    getPostsByUserName(username: string): PostType[] {
        const user = this.userService.getAllUsers().find(u => u.userName === username);
        if (!user) throw new HttpError(404, "User not found");
        return this.posts.filter(p => p.userId === String(user.id));
    }
}

export const postService = new PostService(new UserServiceEmbedded());