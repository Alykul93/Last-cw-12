import {createAsyncThunk} from "@reduxjs/toolkit";

import axiosApi from "../../../axiosApi.ts";
import type {CommentMutation, getComments} from "../../../types";
import type {RootState} from "../../../app/store.ts";


export const fetchComments = createAsyncThunk<getComments[], string>(
    "comments/fetch",
    async (_id) => {

        const response = await axiosApi.get<getComments[]>(`/comments?recipeId=${_id}`);


        return response.data;
    }
);

export const addComment = createAsyncThunk<void, CommentMutation, { state: RootState }>(
    "comments/add",
    async (comment, {getState}) => {
        const token = getState().users.user?.token;
        await axiosApi.post(`/comments`, comment, {headers: {Authorization: token},});

    }
);

export const deleteComment = createAsyncThunk<string, string, { state: RootState }>(
    "comments/delete",
    async (id, {getState}) => {
        const token = getState().users.user?.token;

        const headers = {
            Authorization: token,
        };

        await axiosApi.delete(`/comments/${id}`, {headers});

        return id;
    }
);