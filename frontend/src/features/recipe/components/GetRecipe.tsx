import {CircularProgress, Grid, Typography} from "@mui/material";
import {useEffect} from "react";


import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import {selectRecipe, selectRecipeFetch} from "../recipeSile.ts";
import {fetchAllRecipe} from "../recipeThunks.ts";
import GetRecipeItem from "./GetRecipeItem.tsx";

const GetRecipe = () => {
    const dispatch = useAppDispatch();
    const allRecipe = useAppSelector(selectRecipe);
    const isFetching = useAppSelector(selectRecipeFetch);

    useEffect(() => {
        dispatch(fetchAllRecipe());
    }, [dispatch]);

    return (
        <Grid container direction="column" spacing={2}>

            <Grid container justifyContent="space-between" alignItems="center">

                <Grid>
                    <Typography variant="h4">Recipe List 🥣📖</Typography>
                </Grid>


            </Grid>


            <Grid container direction="row" spacing={3} sx={{mt: 2}}>
                {isFetching ? (
                    <Grid>
                        <CircularProgress/>
                    </Grid>
                ) : allRecipe.length > 0 ? (
                    allRecipe.map((recipe) => (
                        <Grid
                            size={{xs: 12, sm: 12, md: 6}}
                        >
                            <GetRecipeItem
                                _id={recipe._id}
                                title={recipe.title}
                                image={recipe.image}
                                recipe={recipe.recipe}


                                user={recipe.user}
                            />
                        </Grid>
                    ))
                ) : (
                    <Grid>
                        <Typography variant="h6" color="text.secondary">
                            Рецепты не найдены ☠️☠️☠️
                        </Typography>
                    </Grid>
                )}
            </Grid>
        </Grid>
    );
};

export default GetRecipe;