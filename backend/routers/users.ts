import express from "express";
import mongoose from "mongoose";
import User from "../modeles/User";
import {UserName} from "../types";


import {imagesUpload} from "../multer";
import config from "../config";
import {OAuth2Client} from "google-auth-library";




const usersRouter = express.Router();
const googleClient = new OAuth2Client(config.google.client_id);

usersRouter.post('/', imagesUpload.single('avatar'), async (req, res, next) => {

    try {

        const usersData: Omit<UserName, 'token' | 'role'> = {
            username: req.body.username,
            password: req.body.password,
            displayName: req.body.displayName,
            avatar: req.file ? req.file.filename : null,


        };

        if (!usersData.username.trim() || !usersData.password.trim() || !usersData.displayName.trim()) {
            return res.status(401).send("Invalid username or password");
        }

        const users = new User(usersData);
        users.generateToken();

        await users.save();
        res.send(users)

    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(error);
        }
        next(error)
    }
});

usersRouter.post('/sessions', async (req, res) => {
    const users = await User.findOne({username: req.body.username});
    if (!users) {
        return res.status(400).send({error: "User not found"});
    }

    const isMatch = await users.checkPassword(req.body.password);

    if (!isMatch) {
        return res.status(400).send({error: "Password not match☠️☠️☠️☠️"});
    }
    users.generateToken();
    await users.save();
    res.send(users);
});


usersRouter.post('/google', async (req, res, next) => {
    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: req.body.credential,
            audience: config.google.client_id,

        });

        const payload = ticket.getPayload();
        if (!payload) {
            return res.status(400).send({error: "Invalid credential"});
        }

        const email = payload.email;
        const id = payload.sub;
        const displayName = payload.name;
        const avatar = payload.picture;


        if (!email || !displayName) {
            return res.status(400).send({error: "Invalid email or displayName"});
        }

        let user = await User.findOne({googleId: id});

        if (!user) {
            user = new User({
                username: email,
                password: crypto.randomUUID(),
                googleId: id,
                displayName,
                avatar
            });
        }

        user.generateToken();
        await user.save();

        res.send(user)

    } catch (error) {
        next(error)
    }
})


usersRouter.delete('/sessions', async (req, res, next) => {
    try {
        const token = req.get('Authorization');
        if (!token) {
            return res.status(204).send()
        }
        const user = await User.findOne({token});
        if (!user) {
            return res.status(204).send()
        }

        user.generateToken();
        user.save();

        res.status(204).send()
    } catch (error) {
        next(error)
    }
})

export default usersRouter;