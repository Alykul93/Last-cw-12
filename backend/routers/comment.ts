import express from 'express';

import auth from '../middleware/auth';
import mongoose from 'mongoose';
import {CommentInfo, RequestWithUser} from "../types";
import Comment from "../modeles/Comment";
import Recipe from "../modeles/Recipe";

const commentsRouter = express.Router();

commentsRouter.post('/', auth, async (req, res) => {

    const user = (req as RequestWithUser).users;
    const commentData: CommentInfo = {

        user: user._id,

        recipe: req.body.recipe,

        text: req.body.text,
    };


    if (!commentData.recipe || commentData.text.trim() === '') {
        return res.status(400).send({error: "Recipe ID and comment text are required."});
    }

    if (!commentData.user) {
        return res.status(401).send({error: "Unauthorized access: User not logged in."});
    }

    try {

        const comment = new Comment(commentData);
        await comment.save();


        res.send(comment);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {

            return res.status(400).send({error: error.message});
        }
        res.status(500).send({error: 'Internal Server Error'});
    }
});


commentsRouter.get('/', async (req, res, next) => {
    try {

        const {recipeId} = req.query;


        if (!recipeId) {
            return res.status(400).send({error: 'Recipe ID is required.'});
        }


        const comments = await Comment.find({recipe: recipeId})
            .populate("user", "displayName avatar")
            .sort({createdAt: 1});

        res.send(comments);

    } catch (e) {

        next(e);
    }
});


commentsRouter.delete('/:id', auth, async (req, res, next) => {
    try {

        const user = (req as RequestWithUser).users;
        const commentId = req.params.id;


        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).send({error: 'Comment not found'});
        }


        const recipe = await Recipe.findById(comment.recipe);

        if (!recipe) {

            return res.status(404).send({error: 'Associated Recipe not found'});
        }


        const isCommentAuthor = comment.user.toString() === user._id.toString();


        const isRecipeAuthor = recipe.user.toString() === user._id.toString();


        if (isCommentAuthor || isRecipeAuthor) {

            await Comment.deleteOne({_id: commentId});

        } else {

            return res.status(403).send({error: 'Unauthorized: You do not have permission to delete this comment.'});
        }


        res.status(204).end();

    } catch (error) {

        if (error instanceof mongoose.Error.CastError) {
            return res.status(400).send({error: 'Invalid Comment ID format'});
        }
        next(error);
    }
});


export default commentsRouter;