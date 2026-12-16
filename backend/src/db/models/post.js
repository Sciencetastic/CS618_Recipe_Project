import mongoose, { Schema } from 'mongoose'
const postSchema = new Schema(
  {
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'user', required: true },
    //This is the likes field inside the postschema,
    // each recipe like stores userID and the backend
    // counts those Ids to get the total.
    likes: [{ type: Schema.Types.ObjectId, ref: 'user' }],
    contents: String,
    tags: [String],
    ingredients: [String],
    imageUrl: String,
  },
  { timestamps: true },
)
export const Post = mongoose.model('post', postSchema)
