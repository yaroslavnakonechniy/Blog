import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import cors from "cors";

import { registerValidation, loginValidation, postCreateValidation } from "./validations/validation.js";
import { UserController, PostController } from "./controllers/index.js";
import { checkAuth, handleValidationErrors } from "./utils/index.js";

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

const storage = multer.diskStorage({
    destination: (_, __, cb) => {
        cb(null, "uploads");
    },
    filename: (_, file, cb) => {
        const uniqueName =
            Date.now() + "-" + file.originalname.replace(/\s/g, "_");

        cb(null, uniqueName);
    }
});

const upload = multer({ storage });

app.use(express.json());
app.use(cors());
console.log("START BACKEND");
app.post("/auth/login", loginValidation, handleValidationErrors, UserController.login);
app.post("/auth/registration", registerValidation, handleValidationErrors, UserController.register);
app.get("/auth/me", checkAuth, UserController.getMe);

app.use("/uploads", express.static("uploads"));

app.post("/upload", checkAuth, upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded",
        });
    }

    res.json({
        url: `http://localhost:3000/uploads/${req.file.filename}`,
    });
});
console.log("REGISTER /posts");
app.get("/posts", PostController.getAllPosts);
app.get("/posts/tags", PostController.getLastTags);
app.get("/posts/:id", PostController.getOnePost);
app.post("/posts", checkAuth, postCreateValidation, handleValidationErrors, PostController.createPost);
app.delete("/posts/:id", checkAuth, PostController.removePost);
app.patch("/posts/:id", checkAuth, handleValidationErrors, PostController.updatePost);
app.get("/tags", PostController.getLastTags);

app.listen(4444, (err) => {
    console.log('SServer OK!');
});
