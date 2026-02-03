import  { model, Schema, Types } from "mongoose";

interface UserI{
    _id:Types.ObjectId,
    username:string,
    email:string,
    password:string,
    avatar?:string,
}
interface DestinationI{
    _id:Types.ObjectId,
    name:string,
    state:string,
    description:string,
    tags:string[],
    coverImage:string,
}
interface PostI{
    _id:Types.ObjectId,
    title:string,
    content:string,
    image:string,
    authorId:Types.ObjectId,
    destinationId:Types.ObjectId,
    upVotes:number,
    downVotes:number,
    createdAt:Date
}
interface CommentI{
    _id:Types.ObjectId,
    content:string,
    authorId:Types.ObjectId,
    postId:Types.ObjectId,
    parentComment:Types.ObjectId
}
interface VoteI{
    _id:Types.ObjectId,
    userId:Types.ObjectId,
    postId:Types.ObjectId,
    vote:number
}

const userSchema = new Schema<UserI>({

    username:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    avatar: {type:String,default:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"},
},{timestamps:true})

const destinationSchema = new Schema<DestinationI>({
    name:{type:String, required:true},
    state:{type:String , required:true},
    description:{type:String,required:true},
    tags:[{type:String}],
    coverImage:{type:String,required:true},
},{timestamps:true})

const postSchema = new Schema<PostI>({
    title:{type:String,required:true},
    content:{type:String,required:true},
    image:String,
    authorId:{type:Schema.Types.ObjectId, ref:'User'},
    destinationId:{type:Schema.Types.ObjectId, ref:'Destination'},
    upVotes:{type:Number,default:0},
    downVotes:{type:Number,default:0}
})
const commentSchema = new Schema<CommentI>({
    content:{type:String,required:true},
    authorId:{type:Schema.Types.ObjectId,required:true,ref:'User'},
    postId:{type:Schema.Types.ObjectId,required:true,ref:'Post'},
    parentComment:{type:Schema.Types.ObjectId,default:null}
})
const voteSchema = new Schema<VoteI>({
    userId:{type:Schema.Types.ObjectId},
    postId:{type:Schema.Types.ObjectId},
    vote:{type:Number}
})

const userModel = model<UserI>('User',userSchema);
const destinationModel = model<DestinationI>('Destination',destinationSchema);
const postModel = model<PostI>('Post',postSchema);
const commentModel = model<CommentI>('Comment',commentSchema);
const voteModel = model<VoteI>('Vote',voteSchema);

export {userModel,destinationModel,postModel,commentModel,voteModel};