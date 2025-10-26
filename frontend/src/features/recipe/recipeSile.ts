import {createSlice} from "@reduxjs/toolkit";
import type {Recipe, RecipeWithComments} from "../../types";
import {createRecipe, fetchAllRecipe, fetchOneRecipe, fetchUserRecipes} from "./recipeThunks";

interface RecipeState {
    items: Recipe[];
    oneRecipe: RecipeWithComments | null;
    recipeLoading: boolean;
    oneUserRecipe: Recipe[]
    createLoading: boolean;
    oneRecipeLoading: boolean;
    oneLoading: boolean;
}

const initialState: RecipeState = {
    items: [],
    oneRecipe: null,
    oneUserRecipe: [],
    recipeLoading: false,
    createLoading: false,
    oneRecipeLoading: false,
    oneLoading: false,
};

const recipeSlice = createSlice({
    name: "recipe",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createRecipe.pending, (state) => {
                state.createLoading = true;
            })
            .addCase(createRecipe.fulfilled, (state) => {
                state.createLoading = false;
            })
            .addCase(createRecipe.rejected, (state) => {
                state.createLoading = false;
            });

        builder
            .addCase(fetchAllRecipe.pending, (state) => {
                state.recipeLoading = true;
            })
            .addCase(fetchAllRecipe.fulfilled, (state, {payload}) => {
                state.recipeLoading = false;
                state.items = payload;
            })
            .addCase(fetchAllRecipe.rejected, (state) => {
                state.recipeLoading = false;
            });

        builder
            .addCase(fetchOneRecipe.pending, (state) => {
                state.oneRecipeLoading = true;
            })
            .addCase(fetchOneRecipe.fulfilled, (state, {payload}) => {
                state.oneRecipeLoading = false;
                state.oneRecipe = payload;
            })
            .addCase(fetchOneRecipe.rejected, (state) => {
                state.oneRecipeLoading = false;
            });


        builder
            .addCase(fetchUserRecipes.pending, (state) => {
                state.oneLoading = true;
            })
            .addCase(fetchUserRecipes.fulfilled, (state, {payload}) => {
                state.oneLoading = false;
                state.oneUserRecipe = payload;
            })
            .addCase(fetchUserRecipes.rejected, (state) => {
                state.oneLoading = false;
            });
    },
    selectors: {
        selectRecipe: (state) => state.items,
        selectRecipeFetch: (state) => state.recipeLoading,
        selectCreate: (state) => state.createLoading,
        selectOneRecipe: (state) => state.oneRecipe,
        selectOneRecipeLoading: (state) => state.oneRecipeLoading,
        selectOnePersonRecipe: (state) => state.oneUserRecipe,
        selectOneLoading: (state) => state.oneLoading
    },
});

export const recipeReducer = recipeSlice.reducer;
export const {
    selectRecipe,
    selectRecipeFetch,
    selectCreate,
    selectOneRecipe,
    selectOneRecipeLoading,
    selectOneLoading,
    selectOnePersonRecipe
} = recipeSlice.selectors;
