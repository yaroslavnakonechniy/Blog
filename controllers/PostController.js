import PostModel from "../modules/Post.js";

export const createPost = async (req, res) => {
    try{

        const doc = new PostModel({
            title: req.body.title,
            text: req.body.title,
            imageUrl: req.body.imageUrl,
            tags: req.body.tags,
            user: req.userId,
        });

        const post = await doc.save();

        res.json(post);
    } catch (err) {
        res.status(500).json({
            message: "Can not CREATE POST!"
        });
    }
};
