import { createPostService, deletePostService, getAllPostService, updatePostService } from "../services/postServices.js";
import {statusCodes} from "../helpers/postHelpers.js"

export const createPost = async (req, res) => {
    try {
        const {title,content } = req.body

        console.log(req.body);


        const response = await createPostService(req.body)

        console.log(response);

        if (!response.success) {
            const status = statusCodes.find((item) => item.code === 500);
            return res.status(status.code).json({ success: false, message: "post creation failed!", error: response.error })
        }

        const status = statusCodes.find((item) => item.code === 201);
        res.status(status.code).json({ success: true, post: response.post, message: "post created successfully!" })

    } catch (error) {
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({ success: false,error:error.message, message:`big problem ${status.message} `})
    }}

    export const getAllPosts = async (req, res) => {
    try {
        const posts = await getAllPostService()

        if (!posts.success) {
            const status = statusCodes.find((item) => item.code === 500);
            return res.status(status.code).json({ success: false, error: posts.error, message: `No products found: ${status.message}` });
        }

        if (!posts || posts.allPosts.length === 0) {
            {
                const status = statusCodes.find((item) => item.code === 404);

                return res.status(status.code).json({ success: false, message: `No posts found: ${status.message}` });
            }
        }

        const status = statusCodes.find((item) => item.code === 200);
        res.status(status.code).json({ success: true, message: "Posts fetched successfully!", quantity: posts.allPosts.length, data:posts, });

    } catch (error) {
        console.log(error);
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({ success: false, message: `getAllPosts: ${status.message}` });

    }
}
export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await updatePostService(id,req.body)

        if (!post.success) {
            const status = statusCodes.find((item) => item.code === 404);
            return res.status(status.code).json({ success: false, error: post.error, message: `Post not found: ${status.message}` });
        }
        const status = statusCodes.find((item) => item.code === 200);
        res.status(status.code).json({ success: true, message: "Post updated successfully!", data:post.post });


    } catch (error) {
        console.log(error);
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({ success: false, message: `: ${status.message}` });
    }
}
   export const deletePostById = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await deletePostService(id)

        if (!post.success) {
            const status = statusCodes.find((item) => item.code === 404);
            return res.status(status.code).json({ success: false, error: post.error, message: `Post not found: ${status.message}` });
        }
        const status = statusCodes.find((item) => item.code === 200);
        res.status(status.code).json({ success: true, message: "Post deleted successfully!", data: post.post });


    } catch (error) {
        console.log(error);
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({ success: false, message: `getPostById: ${status.message}` });
    }
}
