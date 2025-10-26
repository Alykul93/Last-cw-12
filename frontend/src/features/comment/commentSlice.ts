import {createSlice} from "@reduxjs/toolkit";


import {addComment, fetchComments} from "./components/commentThunks.ts";
import type {getComments} from "../../types";

interface CommentState {
    items: getComments[];
    loading: boolean;
    addLoading: boolean;
    deleteLoading: boolean;
}

const initialState: CommentState = {
    items: [],
    loading: false,
    addLoading: false,
    deleteLoading: false,
};

const commentSlice = createSlice({
    name: "comment",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchComments.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchComments.fulfilled, (state, {payload}) => {
                state.loading = false;
                state.items = payload
            })
            .addCase(fetchComments.rejected, (state) => {
                state.loading = false;
            });

        builder
            .addCase(addComment.pending, (state) => {
                state.addLoading = true;
            })
            .addCase(addComment.fulfilled, (state) => {
                state.addLoading = false;

            })
            .addCase(addComment.rejected, (state) => {
                state.addLoading = false;
            });


    },
    selectors: {
        selectComments: (state) => state.items,
        selectCommentsLoading: (state) => state.loading,
        selectAddCommentLoading: (state) => state.addLoading,
        selectDeleteCommentLoading: (state) => state.deleteLoading,
    },
});

export const commentReducer = commentSlice.reducer;

export const {
    selectComments,
    selectCommentsLoading,
    selectAddCommentLoading,
    selectDeleteCommentLoading,
} = commentSlice.selectors;