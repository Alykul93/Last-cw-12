import mongoose from "mongoose";
import User from "./User";
import {RecipeInfo} from "../types";

const Schema = mongoose.Schema;

const RecipeSchema = new Schema<RecipeInfo>({

    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,

        validate: {
            validator: async (value: mongoose.Types.ObjectId) => {
                const user = await User.findById(value);
                return Boolean(user);
            },
            message: `User does not exist`,
        }
    },


    title: {
        type: String,
        required: true,
    },

    recipe: {
        type:String,
        required: true,
    },

    image: {
        type: String,
        required: true,
    },





});

const Recipe = mongoose.model('Recipe', RecipeSchema);
export default Recipe;