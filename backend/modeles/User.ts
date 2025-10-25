import mongoose, {Model} from "mongoose";
import bcrypt from "bcrypt";

import {randomUUID} from "node:crypto";
import {UserName} from "../types";


interface UsersMethods {
    checkPassword(userName: string): Promise<boolean>;

    generateToken(): void;
}

type UserModal = Model<UserName, unknown, UsersMethods>

const Schema = mongoose.Schema;

const SALT_WORK_FACTOR = 10;

const UserSchema = new Schema<UserName, UserModal, UsersMethods>({
    username: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: async function(value: string): Promise<boolean> {
                if (!this.isModified('username')){
                    return true;
                }
                const users = await User.findOne({username: value});
                return Boolean(!users);
            },
            message: 'This user is already registered'
        }
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,
        required: true,
    },
    role:{
        type: String,
        required: true,
        default: 'user',
        enum: ['admin', 'user', ],

    },
    displayName:{
        type: String,
        required: true,
    },
    googleId: {
        type: String,
    },
    avatar: {
        type: String,
    }
});

UserSchema.pre("save", async function (next) {

    if (!this.isModified("password")) {
        return next();
    }

    const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    const hash = await bcrypt.hash(this.password, salt);

    this.password = hash;
    next();
});

UserSchema.set('toJSON', {
    transform: (_doc, ret: Partial<UserName>) => {
        delete ret.password;
        return ret;
    }
});

UserSchema.methods.checkPassword = function (password: string) {
    return bcrypt.compare(password, this.password);

};

UserSchema.methods.generateToken = function () {
    this.token = randomUUID();
}

const User = mongoose.model<UserName, UserModal>("User", UserSchema);
export default User