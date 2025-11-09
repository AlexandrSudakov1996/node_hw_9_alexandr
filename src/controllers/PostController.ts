import { Request, Response } from "express";
import { PostService } from "../service/PostService.js";
import { HttpError } from "../errorHandler/HttpError.js";
import { responseJson, responseText } from "../utils/tools.js";

export class PostController {
    constructor(private postService: PostService) {}

    getAllPosts(req: Request, res: Response) {
        const posts = this.postService.getAllPosts();
        responseJson(res, 200, posts);
    }

    getPostById(req: Request, res: Response) {
        const { postId } = req.query;
        if (!postId) throw new HttpError(400, "Missing postId");
        const post = this.postService.getPostById(postId as string);
        responseJson(res, 200, post);
    }

    addPost(req: Request, res: Response) {
        const body = req.body;
        if (!body.id || !body.userId || !body.title || !body.text) {
            throw new HttpError(400, "Missing required fields");
        }
        this.postService.addPost(body);
        responseText(res, 201, "Post successfully added");
    }

    deletePost(req: Request, res: Response) {
        const { postId } = req.query;
        if (!postId) throw new HttpError(400, "Missing postId");
        const deleted = this.postService.deletePost(postId as string);
        responseJson(res, 200, deleted);
    }

    getPostsByUserName(req: Request, res: Response) {
        const { username } = req.params;
        if (!username) throw new HttpError(400, "Missing username");
        const posts = this.postService.getPostsByUserName(username);
        responseJson(res, 200, posts);
    }
}