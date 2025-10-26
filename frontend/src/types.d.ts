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


export interface RecipeMutation {
    title: string;
    recipe: string;
    image: string;
    user: string;
}

export interface UserInfo {
    _id: string;
    displayName: string;

}


export interface Recipe {
    _id: string;
    title: string;
    recipe: string;
    image: string;


    user: UserInfo;

}


export interface Recipe {
    _id: string;
    title: string;
    recipe: string;
    image: string;
    user: {
        _id: string;
        displayName: string;
    };
}

export interface Comments {
    _id: string;
    text: string;
    recipe: string;
    user: {
        _id: string;
        displayName: string;
        avatar: string;
    };
}

export interface CommentMutation {
    user: string;
    recipe: string;
    text: string;

}


export interface RecipeWithComments {
    recipe: Recipe;
    comments: Comments[];
}


export interface RecipeComment {
    _id: string;
    text: string;
    recipe: string;
    user: {
        _id: string;
        displayName: string;
        avatar: string;
    };
}

export interface RecipeWithComments extends Recipe {
    comments: RecipeComment[];
}


export interface getComments {
    _id: string;
    text: string;
}