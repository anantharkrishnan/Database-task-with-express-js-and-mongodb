import { model, Schema } from "mongoose";

const postSchema=Schema({
    title:{type:String,required:true},
    content:{type:String,required:true}
})
export const Post=model("Post",postSchema)