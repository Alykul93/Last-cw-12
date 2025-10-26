import {createAsyncThunk} from "@reduxjs/toolkit";
import axiosApi from "../../axiosApi";
import type {Recipe, RecipeMutation, RecipeWithComments} from "../../types";
import type {RootState} from "../../app/store.ts";

export const fetchAllRecipe = createAsyncThunk<Recipe[], void>(
    `recipe/fetchRecipe`,
    async (_) => {


        const {data: recipe} = await axiosApi.get<Recipe[]>(`/recipes`);


        return recipe;
    }
);


export const fetchOneRecipe = createAsyncThunk<RecipeWithComments, string>(
    "recipes/fetchOneRecipe",
    async (_id) => {
        const {data} = await axiosApi.get(`/recipes/${_id}`);


        return data;
    }
);


export const fetchUserRecipes = createAsyncThunk<Recipe[], string>(
    `recipes/fetchUserRecipes`,

    async (userId) => {

        const response = await axiosApi.get<Recipe[]>(`/recipes?userId=${userId}`);


        return response.data;
    }
);


export const createRecipe = createAsyncThunk<void, RecipeMutation, { state: RootState }>(
    'recipe/create', async (recipe, {getState}) => {
        const formData = new FormData();
        const token = getState().users.user?.token;
        const keys = Object.keys(recipe) as (keyof RecipeMutation)[];
        keys.forEach((key) => {
            const value = recipe[key];
            if (value !== null) {
                formData.append(key, value);
            }
        });

        await axiosApi.post('/recipes', formData, {headers: {Authorization: token},});
    });


export const deleteRecipe = createAsyncThunk<void, string, { state: RootState }>(
    'recipe/delete',
    async (id, {getState}) => {
        const token = getState().users.user?.token;

        const headers = {
            Authorization: token
        };

        await axiosApi.delete(`/recipes/${id}`, {headers});


    }
);
