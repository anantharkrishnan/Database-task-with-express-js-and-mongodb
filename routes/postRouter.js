import { Router } from "express";
import { createPost, deletePostById, getAllPosts, updatePost } from "../controllers/postController.js";

const router=Router()

 router.route("/addPosts").post(createPost)
 router.route("/getPosts").get(getAllPosts)
 router.route("/post/:id").patch(updatePost)
 router.route("/delposts/:id").delete(deletePostById)






export default router