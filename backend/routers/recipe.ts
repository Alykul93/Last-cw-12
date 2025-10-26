import express from 'express';


import mongoose from 'mongoose';
import {imagesUpload} from "../multer";
import Recipe from "../modeles/Recipe";
import {RecipeInfo, RequestWithUser} from "../types";
import auth from "../middleware/auth";
import Comment from "../modeles/Comment";

const recipeRouter = express.Router();

recipeRouter.post('/', auth, imagesUpload.single('image'), async (req, res) => {


    if (!req.file) {
        return res.status(400).send({error: "Image file is required."});
    }


    const recipeData: RecipeInfo = {
        user: req.body.user,

        title: req.body.title,

        recipe: req.body.recipe,

        image: req.file.filename,
    };


    if (!recipeData.title || recipeData.title.trim() === '' ||
        !recipeData.recipe || recipeData.recipe.trim() === '') {
        return res.status(400).send({error: "Title and recipe instructions cannot be empty."});
    }

    try {

        const newRecipe = new Recipe(recipeData);
        await newRecipe.save();

        res.send(newRecipe);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {

            return res.status(400).send({error: error.message});
        }
        res.status(500).send({error: 'Internal Server Error'});
    }
});


recipeRouter.get('/', async (req, res, next) => {
    const {userId} = req.query;
    try {
        if (userId) {
            const recipe = await Recipe.find({user: userId}).populate('user', ' displayName');
            res.status(200).send(recipe);
        } else {
            const recipe = await Recipe.find().populate('user', ' displayName');
            res.status(200).send(recipe);
        }


    } catch (error) {
        next(error);
    }
})

recipeRouter.get('/:id', async (req, res) => {
    try {
        const recipeId = req.params.id;

        const recipe = await Recipe.findById(recipeId)

            .populate('user', 'displayName avatar');

        if (!recipe) {
            return res.status(404).send({error: 'Recipe not found'});
        }

        const comments = await Comment.find({recipe: recipeId})

            .populate('user', 'displayName avatar')
            .sort({createdAt: -1});

        res.send({
            recipe,
            comments,
        });

    } catch (error) {
        if (error instanceof mongoose.Error.CastError) {
            return res.status(400).send({error: 'Invalid Recipe ID format'});
        }
        res.status(500).send({error: 'Internal Server Error'});
    }
});

recipeRouter.delete('/:id', auth, async (req, res, next) => {
    try {
        const user = (req as RequestWithUser).users;

        const recipe = await Recipe.findOne({_id: req.params.id});
        if (!recipe) {
            return res.status(404).send({error: 'No Recipe with this id'});
        }

        if (recipe.user.toString() === user._id.toString()) {
            await Recipe.deleteOne({_id: req.params.id});
        } else {
            return res.status(403).send({error: 'Unauthorized'});
        }

        res.status(204).send(recipe);
    } catch (error) {
        next(error)
    }
});


export default recipeRouter;