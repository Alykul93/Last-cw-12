import {Grid, CircularProgress} from "@mui/material";
import {useParams} from "react-router-dom";
import {type FormEvent, useEffect, useState,} from "react";
import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import {fetchOneRecipe} from "../recipeThunks.ts";
import {selectOneRecipe, selectOneRecipeLoading} from "../recipeSile.ts";
import {addComment, deleteComment} from "../../comment/components/commentThunks.ts";
import {selectUser} from "../../users/usersSlice.ts";
import RecipeCard from "./RecipeCard.tsx";

import type {CommentMutation} from "../../../types";
import CommentForm from "../../comment/components/CommentForm.tsx";

const RecipeDetails = () => {
    const dispatch = useAppDispatch();
    const {_id} = useParams<{ _id: string }>();

    const data = useAppSelector(selectOneRecipe);
    const loading = useAppSelector(selectOneRecipeLoading);
    const currentUser = useAppSelector(selectUser);

    const [text, setText] = useState("");

    useEffect(() => {
        if (_id) {
            dispatch(fetchOneRecipe(_id));
        }
    }, [dispatch, _id]);

    if (loading || !data) {
        return (
            <Grid container justifyContent="center" sx={{mt: 4}}>
                <CircularProgress/>
            </Grid>
        );
    }

    const {recipe, comments} = data;

    const submitFormHandler = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!text.trim() || !currentUser || !recipe._id) return;

        const payload: CommentMutation = {
            user: currentUser._id,
            recipe: recipe._id,
            text,
        };

        await dispatch(addComment(payload));
        await dispatch(fetchOneRecipe(recipe._id));
        setText("");
    };

    const handleDeleteComment = async (commentId: string) => {
        await dispatch(deleteComment(commentId));
        await dispatch(fetchOneRecipe(recipe._id));
    };

    return (
        <Grid container spacing={2}>
            <Grid size={{xs: 12, sm: 12, md: 6, lg: 10}}>
                <RecipeCard
                    recipe={recipe}
                    comments={comments}
                    currentUser={currentUser}
                    onDeleteComment={handleDeleteComment}
                />
            </Grid>
            <Grid size={{xs: 12, sm: 12, md: 6, lg: 10}}>
                {currentUser && (
                    <CommentForm
                        text={text}
                        onChange={setText}
                        onSubmit={submitFormHandler}
                    />
                )}
            </Grid>
        </Grid>
    );
};

export default RecipeDetails;