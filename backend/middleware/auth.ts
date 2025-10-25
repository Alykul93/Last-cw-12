import {NextFunction, Response, Request} from "express";

import User from "../modeles/User";
import {RequestWithUser} from "../types";


const auth = async (expressReq: Request, res: Response, next: NextFunction) => {
    const req = expressReq as RequestWithUser;

    const token = req.get('Authorization');
    if (!token) {
        return res.status(401).send({error: 'No token present'});
    }

    const users = await User.findOne({token});
    if (!users) {
        return res.status(401).send({error: 'Wrong token'});
    }

    req.users = users
    console.log('✅ Authenticated user:', req.users._id);

    next();
};

export default auth;






