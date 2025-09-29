import { Post } from "../models/postModel.js"

export const createPostService= async(postDetails)=>{
    try {
        const post = new Post(postDetails)
        await post.save()
        return {success:true,post}

    } catch (error) {
        console.log(error.message);
        return {success:false,message:error.message}
        
    }
}
export const getAllPostService=async()=>{
    try {
        const allPosts =await Post.find()
        return {success:true,allPosts}

    } catch (error) {
        return { success: false, error: error.message }
    }
}



export const updatePostService = async (id, updateData) => {
  try {
    const post = await Post.findByIdAndUpdate(id, updateData, {
      new: true,          
      runValidators: true 
    });

    if (!post) {
      return { success: false, error: "Post not found!" };
    }

    return { success: true, post }; 
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deletePostService = async (id) => {
    try {

        
        const post = await Post.findById(id)
        if (!post) {
            return { success: false, error: "Post not found!" }
        }

        
        await Post.findByIdAndDelete(id)

        return { success: true, post }

    } catch (error) {
        return { success: false, error: error.message }
    }
}
