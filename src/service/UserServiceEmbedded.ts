import { UserService } from "./UserService.js";
import { User } from "../model/user.js";
import { UserPersistanceFileService } from "./UserPersistanceFileService.js";
import fs from "fs";
import { myLogger } from "../utils/logger.js";
import { HttpError } from "../errorHandler/HttpError.js";

export class UserServiceEmbedded implements UserService, UserPersistanceFileService {
    private users: User[] = [{ id: 7, userName: "Bond" }];

    addUser(user: User): boolean {
        if (this.users.find(u => u.id === user.id)) {
            throw new HttpError(409, "User already exists");
        }
        this.users.push(user);
        return true;
    }

    getAllUsers(): User[] {
        return [...this.users];
    }

    getUserById(userId: number): User {
        const user = this.users.find(u => u.id === userId);
        if (!user) throw new HttpError(404, "User not found");
        return user;
    }

    removeUser(userId: number): User {
        const index = this.users.findIndex(u => u.id === userId);
        if (index === -1) throw new HttpError(404, "User not found");
        return this.users.splice(index, 1)[0];
    }

    updateUser(userId: number, newName: string): boolean {
        const index = this.users.findIndex(u => u.id === userId);
        if (index === -1) throw new HttpError(404, "User not found");
        this.users[index].userName = newName;
        return true;
    }

    restoreDataFromFile(): Promise<void> {
        return new Promise((resolve, reject) => {
            const readStream = fs.createReadStream("data.txt", { highWaterMark: 32 });
            let result = "";

            readStream.on("data", chunk => {
                result += chunk ? chunk.toString() : "[]";
            });

            readStream.on("end", () => {
                try {
                    this.users = result ? JSON.parse(result) : [];
                    myLogger.toFile("Data was restored from file");
                    readStream.close();
                    resolve();
                } catch (err) {
                    myLogger.toFile("Error parsing data");
                    reject(new HttpError(500, "Failed to parse data from file"));
                }
            });

            readStream.on("error", () => {
                myLogger.toFile("File not found");
                reject(new HttpError(500, "File not found. Cannot restore data"));
            });
        });
    }

    saveDataToFile(): Promise<void> {
        return new Promise((resolve, reject) => {
            const writeStream = fs.createWriteStream("data.txt", { encoding: "utf-8", flags: "w" });
            const data = JSON.stringify(this.users);

            writeStream.write(data);
            writeStream.end();

            writeStream.on("finish", () => {
                writeStream.close();
                myLogger.toFile("Data was successfully saved to file");
                resolve();
            });

            writeStream.on("error", () => {
                myLogger.toFile("Error saving data to file");
                reject(new HttpError(500, "Failed to save data to file"));
            });
        });
    }
}


export const userServiceEmbedded = new UserServiceEmbedded();