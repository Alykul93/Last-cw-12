import {Request} from "express";
import {HydratedDocument} from "mongoose";


export interface UserName {
    username: string;
    password: string;
    token: string;
    role:string;
    displayName: string;
    googleId?: string;
    avatar?: string | null;
}

export interface RequestWithUser extends Request {
    users: HydratedDocument<UserName>
}




