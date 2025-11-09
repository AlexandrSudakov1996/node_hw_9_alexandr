import express, { Request, Response } from "express";
import {postService} from "../service/PostService.ts";
import {PostController} from "../controllers/PostController.ts";


export const postRouter = express.Router();
const controller = new PostController(postService);


postRouter.use((req, res, next) => {
    console.log("Got request " + req.url);
    next();
});


postRouter.get("/", (req: Request, res: Response) => {
    if (req.query.postId) {
        controller.getPostById(req, res);
    } else {
        controller.getAllPosts(req, res);
    }
});


postRouter.post("/", (req: Request, res: Response) => {
    controller.addPost(req, res);
});


postRouter.delete("/", (req: Request, res: Response) => {
    controller.deletePost(req, res);
});


postRouter.get("/user/:username", (req: Request, res: Response) => {
    controller.getPostsByUserName(req, res);
});