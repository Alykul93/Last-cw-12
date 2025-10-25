
export interface RegisterMutation {
    username: string;
    password: string;
    displayName: string;
    avatar: string | null;
}

export interface loginMutation {
    username: string;
    password: string;

}


export interface User {
    _id: string;
    username: string;
    token: string;
    role: string;
    displayName: string;
    avatar: string | null;

}

export interface ValidationError {
    errors: {
        [key: string]: {
            message: string;
            name: string;
        },
        message: string;
        name: string;
        _message: string;
    }
}

export interface GlobalError {
    error: string;
}
