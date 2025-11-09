import { PostType } from "../model/post.js";

export interface IPostService {
    getAllPosts(): PostType[];
    getPostById(postId: string): PostType;
    addPost(post: PostType): boolean;
    deletePost(postId: string): PostType;
    getPostsByUserName(username: string): PostType[];
}