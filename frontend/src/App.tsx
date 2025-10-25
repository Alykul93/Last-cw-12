
import {Container, Typography} from "@mui/material";

import {Route, Routes} from "react-router-dom";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar.tsx";


import {selectUser} from "./features/users/usersSlice.ts";
import Register from "./features/users/components/Register.tsx";
import Login from "./features/users/components/Login.tsx";
import {useAppSelector} from "./app/hooks.ts";



const App = () => {
    const user = useAppSelector(selectUser);

    return (
        <>
            <header>
                <AppToolbar/>
            </header>
            <Container maxWidth="xl" component="main">
                <Routes>
                    <Route path="/register" element={<Register/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="*" element={<Typography>Not found☠️☠️☠️</Typography>}/>
                </Routes>
            </Container>
        </>
    )
};

export default App


