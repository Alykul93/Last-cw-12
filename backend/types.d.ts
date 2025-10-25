import {Request} from "express";
import {HydratedDocument, Types} from "mongoose";


export interface UserName {
    username: string;
    password: string;
    token: string;

    displayName: string;
    googleId?: string;
    avatar?: string | null;
}

export interface RequestWithUser extends Request {
    users: HydratedDocument<UserName>
}

export interface RecipeInfo {
title: string;
recipe: string;
image: string;
user:  Types.ObjectId;


}


export interface CommentInfo {
    user: Types.ObjectId;
    recipe: Types.ObjectId;
    text: string;
}

