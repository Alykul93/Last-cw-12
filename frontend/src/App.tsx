
import {Container, Typography} from "@mui/material";

import {Route, Routes} from "react-router-dom";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar.tsx";



import Register from "./features/users/components/Register.tsx";
import Login from "./features/users/components/Login.tsx";

import GetRecipe from "./features/recipe/components/GetRecipe.tsx";
import RecipeDetails from "./features/recipe/components/RecipeDetails.tsx";
import UserPage from "./features/recipe/components/UserPage.tsx";
import AddNewRecipe from "./features/recipe/components/AddNewRecipe.tsx";




const App = () => {


    return (
        <>
            <header>
                <AppToolbar/>
            </header>
            <Container maxWidth="xl" component="main">
                <Routes>
                    <Route path="/" element={<GetRecipe/>}/>
                    <Route path="/user-recipe/:_id" element={<RecipeDetails />} />
                    <Route path="/add-recipe" element={<AddNewRecipe />} />
                    <Route path="/users/:_id" element={<UserPage />} />

                    <Route path="/register" element={<Register/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="*" element={<Typography>Not found☠️☠️☠️</Typography>}/>
                </Routes>
            </Container>
        </>
    )
};

export default App


