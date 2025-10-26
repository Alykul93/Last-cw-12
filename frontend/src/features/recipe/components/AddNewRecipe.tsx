import {useNavigate} from "react-router-dom";

import {type ChangeEvent, type FormEvent, useState} from "react";
import {Button, Stack, TextField, Typography} from "@mui/material";


import type {RecipeMutation} from "../../../types";
import {useAppDispatch, useAppSelector} from "../../../app/hooks";
import {createRecipe} from "../recipeThunks.ts";
import FileInput from "../../../components/UI/FileInput/FileInput.tsx";
import {selectUser} from "../../users/usersSlice.ts";


const AddNewRecipe = () => {
    const dispatch = useAppDispatch();

    const navigate = useNavigate();
    const currentUser = useAppSelector(selectUser);
    if (!currentUser) return;
    const [recipe, setRecipe] = useState<RecipeMutation>({
        title: '',
        recipe: '',
        image: '',
        user: currentUser._id,

    });


    const inputChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;

        setRecipe(prev => ({...prev, [name]: value}));
    };

    const fileInputChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, files} = e.target;
        if (files) {
            setRecipe(prev => ({...prev, [name]: files[0]}));

        }
    };


    const submitFormHandler = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();


        await dispatch(createRecipe(recipe));
        navigate('/')
    }


    return (

        <Stack spacing={2} component="form" onSubmit={submitFormHandler}>
            <Typography variant="h4">Add Album📕📗🖋️</Typography>

            <TextField
                name="title"
                label="Title"
                multiline
                minRows={3}
                value={recipe.title}
                onChange={inputChangeHandler}


            />


            <TextField
                name="recipe"
                label="Recipe"
                multiline
                minRows={3}

                value={recipe.recipe}
                onChange={inputChangeHandler}

            />


            <FileInput name="image" label="Image" onChange={fileInputChangeHandler}/>


            <Button type="submit"
                    variant="contained"
                    color="primary"

            >
                Send
            </Button>
        </Stack>
    );
};

export default AddNewRecipe;