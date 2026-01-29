import  { model, Schema, Types } from "mongoose";
import { kStringMaxLength } from "node:buffer";

interface UserI{
    _id:Types.ObjectId,
    username:string,
    email:string,
    password:string,
    avatar?:string,
    createdAt:Date
}
interface DestinationI{
    _id:Types.ObjectId,
    name:string,
    state:string,
    description:string,
    tags:string[],
    coverImage:string,
    createdAt:Date
}
interface PostI{
    _id:Types.ObjectId,
    title:string,
    content:string,
    image:string,
    authorId:Types.ObjectId,
    destinationId:Types.ObjectId,
    upVotes:Number,
    downVotes:Number,
    createdAt:Date
}

const userSchema = new Schema<UserI>({
    _id: {type:Schema.Types.ObjectId},
    username:String,
    email:String,
    password:String,
    avatar: {type:String,default:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"},
    createdAt:{type:Date}
})
const destinationSchema = new Schema<DestinationI>({
    _id:{type:Schema.Types.ObjectId},
    name:{type:String, required:true},
    state:{type:String , required:true},
    description:{type:String,required:true},
    tags:{type:[]},
    coverImage:{type:String,required:true},
    createdAt:{type:Date}
})
const postSchema = new Schema<PostI>({
    _id:{type:Schema.Types.ObjectId},
    title:{type:String,required:true},
    content:{type:String,required:true},
    image:String,
    authorId:{type:Schema.Types.ObjectId, ref:'User'},
    destinationId:{type:Schema.Types.ObjectId, ref:'Destination'},
    upVotes:{type:Number},
    downVotes:{type:Number}
})

const userModel = model<UserI>('User',userSchema);
const destinationModel = model<DestinationI>('Destination',destinationSchema);
const postModel = model<PostI>('Post',postSchema);

export {userModel,destinationModel,postModel};