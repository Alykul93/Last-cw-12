import {deleteRecipe, fetchUserRecipes,} from "../recipeThunks.ts";
import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import {useParams, Link} from "react-router-dom"; // Добавляем Link
import {useEffect} from "react";
import {
    selectOneLoading,
    selectOnePersonRecipe,
} from "../recipeSile.ts";
import {API_URL} from "../../../constants.ts";
import {CardMedia, styled, Button} from "@mui/material";
import {selectUser} from "../../users/usersSlice.ts";

const ImageCardMedia = styled(CardMedia)({
    height: 0,
    paddingTop: "56.25%",
    marginBottom: "12px",
    borderRadius: "8px",
});

const UserPage = () => {
    const dispatch = useAppDispatch();
    const {_id} = useParams<{ _id: string }>();
    const dataOne = useAppSelector(selectOnePersonRecipe);
    const loading = useAppSelector(selectOneLoading);


    const currentUser = useAppSelector(selectUser);

    useEffect(() => {
        if (_id) {

            dispatch(fetchUserRecipes(_id));
        }
    }, [dispatch, _id]);
    const handleDelete = async (recipeId: string) => {
        await dispatch(deleteRecipe(recipeId));
        if (_id) {
            await dispatch(fetchUserRecipes(_id));
        }
    };
    return (
        <div>

            <h2>Рецепты пользователя</h2>


            {currentUser?._id === _id && (
                <Link to="/add-recipe">
                    <Button variant="contained" color="primary" sx={{mb: 2}}>
                        Создать новый рецепт
                    </Button>
                </Link>
            )}

            {loading ? (
                <p>Загрузка...</p>
            ) : dataOne.length > 0 ? (
                <ul style={{listStyle: "none", padding: 0}}>
                    {dataOne.map((recipe) => (
                        <li key={recipe._id} style={{marginBottom: "24px"}}>
                            <h3>{recipe.title}</h3>
                            <p>{recipe.recipe}</p>
                            {recipe.image && (
                                <ImageCardMedia image={`${API_URL}/${recipe.image}`}/>
                            )}


                            {currentUser?._id === recipe.user._id && (
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => handleDelete(recipe._id)}
                                >
                                    Удалить
                                </Button>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Нет рецептов</p>
            )}
        </div>
    );
};

export default UserPage;