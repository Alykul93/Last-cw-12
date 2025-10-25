import express from 'express';
import cors from 'cors';
import mongoose from "mongoose";


import usersRouter from "./routers/users";
import recipeRouter from "./routers/recipe";
import commentsRouter from "./routers/comment";


const app = express();
const port = 8000;

app.use(express.json());
app.use(cors())

app.use(express.static('public'));


app.use('/users', usersRouter);
app.use('/recipes', recipeRouter);
app.use('/comments', commentsRouter);


const run = async () => {
    await mongoose.connect('mongodb://localhost/control');

    app.listen(port, () => {
        console.log(`Listening on port ${port}`);
    });

    process.on('exit', () => {
        mongoose.disconnect();
    })
};

run().catch(console.error);

