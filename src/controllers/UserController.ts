import { userServiceEmbedded } from "../service/UserServiceEmbedded.js";
import {UserService} from "../service/UserService.js";
import {responseJson, responseText} from "../utils/tools.js";
import {User} from "../model/user.js";
import e, {Request, Response} from "express";
import {userSchema} from "../joiSchemas/userSchema.js";
import {HttpError} from "../errorHandler/HttpError.js";


export class UserController {
    constructor(private userService: UserService) {
    }


    async addUser(req: Request, res: Response) {
        const body = req.body;
        const {error} = userSchema.validate(body);
        if (error) throw new HttpError(400, error.message);

        const result = await this.userService.addUser(body as User);
        if (!result) throw new HttpError(409, "User already exists");

        responseText(res, 201, "User successfully added");
    }


    getAllUsers(req: Request, res: Response) {
        const result = this.userService.getAllUsers();
        responseJson(res, 200, result);
    }


    removeUser(req: Request, res: Response) {
        const id = req.query.userId;
        if (!id) throw new HttpError(400, "Missing required parameter: userId");

        const removed = this.userService.removeUser(+id);
        if (!removed) throw new HttpError(404, `User with id ${id} not found`);

        responseJson(res, 200, removed);
    }


    getUserById(req: Request, res: Response) {
        const {userId} = req.query;
        if (!userId) throw new HttpError(400, "Missing required parameter: userId");

        const result = this.userService.getUserById(+userId);
        if (!result) throw new HttpError(404, `User with id ${userId} not found`);

        responseJson(res, 200, result);
    }


    updateUser(req: Request, res: Response) {
        const {userId, newName} = req.query;
        if (!userId || !newName) throw new HttpError(400, "Missing required parameters: userId or newName");

        const result = this.userService.updateUser(+userId, newName as string);
        if (!result) throw new HttpError(404, `User with id ${userId} not found`);

        responseText(res, 200, "User successfully updated");
    }
}


export const userControllerEmbedded = new UserController(userServiceEmbedded)
