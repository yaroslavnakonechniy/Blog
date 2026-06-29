import express from "express";
import mongoose from "mongoose";

import { validationResult } from "express-validator";
import { registerValidation, loginValidation, postCreateValidation } from "./validations/validation.js";

import checkAuth from "./utils/checkAuth.js";
import { register, login, getMe } from "./controllers/UserController.js";
import { createPost, getAllPost, getOnePost, removePost, updatePost } from "./controllers/PostController.js";

const DB_NAME = 'blog';
const DB_USER_NAME = 'yaroslav99n_db_user';
const DB_PASSWORD = 'yaroslav645868';

mongoose.connect(`mongodb+srv://${DB_USER_NAME}:${DB_PASSWORD}@cluster0.rhfvxdp.mongodb.net/${DB_NAME}?appName=Cluster0`)
    .then( () => {
        console.log("Conected DB!");
        }   
    ).catch((err) => {
        console.log("DB ERROR", err);
    });
 
const app = express();
app.use(express.json());

app.post("/auth/login", loginValidation, login);

app.post("/auth/registration", registerValidation, register);

app.get("/auth/me", checkAuth, getMe);

app.get("/posts", getAllPost);
app.get("/posts/:id", getOnePost);
app.post("/posts", checkAuth, postCreateValidation,  createPost);
app.delete("/posts/:id", checkAuth, removePost);
app.patch("/posts/:id", checkAuth, updatePost);

app.listen(3000, (err) => {
    if(err) {
        return console.log('error');
    }

    console.log('SServer OK!');
});
