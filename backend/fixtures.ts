import mongoose from "mongoose";
import config from "./config";

import { randomUUID } from "node:crypto";
import User from "./modeles/User";
import Recipe from "./modeles/Recipe";
import Comment from "./modeles/Comment";

const run = async () => {
    await mongoose.connect(config.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection("users");
        await db.dropCollection("recipes");
        await db.dropCollection("comments");
    } catch (e) {
        console.log("Collections were not present, skipping drop...");
    }


    const nurik = await User.create({
        username: "Nurik",
        password: "123",
        token: randomUUID(),
        displayName: "NUR",
        avatar: "fixtures/Kachok.jpg",
    });

    const asel = await User.create({
        username: "Asel",
        password: "124",
        token: randomUUID(),
        displayName: "ASEL",
        avatar: "fixtures/Avatar.png",
    });


    const recipes = await Recipe.create([
        {
            user: nurik._id,
            title: "Кумыз",
            image: "fixtures/Kymuz.jpeg",
            recipe: "Налей молоко в саба, добавь закваску и оставь бродить",
        },
        {
            user: asel._id,
            title: "Жарма",
            image: "fixtures/Jarma.jpg",
            recipe: "Смешай муку с водой, добавь солод и оставь на ночь",
        },
    ]);


    await Comment.create([
        {
            user: asel._id,
            recipe: recipes[0]._id,
            text: "Кумыз получился насыщенным!",
        },
        {
            user: nurik._id,
            recipe: recipes[1]._id,
            text: "Жарма освежает в жару!",
        },
    ]);

    await db.close();
};

run().catch(console.error);