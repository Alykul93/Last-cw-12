import {configureStore,combineReducers} from "@reduxjs/toolkit";


import {usersReducer} from "../features/users/usersSlice.ts";
import storage from "redux-persist/lib/storage";
import {persistReducer, persistStore} from "redux-persist"
import {FLUSH,PAUSE,PERSIST,PURGE,REGISTER,REHYDRATE} from "redux-persist/es/constants";
import {recipeReducer} from "../features/recipe/recipeSile.ts";
import {commentReducer} from "../features/comment/commentSlice.ts";




const userPersistConfig = {
  key: "control:users",
  storage,
  whitelist: ["user"],
};

const rootReducer = combineReducers({
recipe: recipeReducer,
  comment: commentReducer,
  users:persistReducer(userPersistConfig,usersReducer),

})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck:{
        ignoredActions:[FLUSH,REHYDRATE,PAUSE,PERSIST,PURGE,REGISTER]
      }
    })
  }
});
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;