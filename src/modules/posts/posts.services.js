import { col, fn } from "sequelize";
import { commentsModel } from "../../DB/models/comments.model.js";
import { postsModel } from "../../DB/models/posts.model.js";
import { userModel } from "../../DB/models/user.model.js";



//1.Create new Post (using new instance and save) (Get the post data from the body).
export const createPosts = async (req, res, next) => {

    try {
        const { title, content, userId } = req.body;
        const user = await userModel.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const post = new postsModel({ title, content, userId });
        await post.save();

        return res.status(201).json({ message: "Post Created successfully", post });
    } catch (error) {
    return res.status(400).json({ message: "Error",message:error.message });

    }


}

//2.Delete a post by its id (Ensure that only the owner of the post can perform this action)

export const deletePost = async (req, res, next) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const post = await postsModel.findByPk(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        if (post.userId != userId) {
            return res.status(403).json({ message: "you are not authorized to delete this post" });
        }
        await post.destroy();
        return res.status(200).json({ message: "Post deleted" });
    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });

    }
}

//3.Retrieve all posts, including the details of the user who created each post and the associated comments. (Show
//only for the post the “id, title”, and for user “id, name”, and for the comments “id, content”)
export const getAllPosts = async (req, res, next) => {
    try {
        const posts = await postsModel.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: userModel,
                    attributes: ["name"]
                },
                {
                    model: commentsModel,
                    attributes: ["id", "content"]
                }
            ]

        });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });
    }
}


//4.Retrieve all posts and count the number of comments associated with each post.
export const getPostsWithCommentCount = async (req, res, next) => {
    try {
        const posts = await postsModel.findAll({
            attributes: [
                "id",
                "title",
                [fn("COUNT", col("comments.id")), "commentsCount"]
            ]
            ,
            include: [
                {
                    model: commentsModel,
                    attributes: []
                }
            ],
            group: ["post.id"]
               
           
        });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(400).json({ message: "Error",message:error.message });
    }
}
