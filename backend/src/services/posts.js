import { Post } from '../db/models/post.js'
import { User } from '../db/models/user.js'

export async function createPost(
  userId,
  { title, ingredients, imageUrl, contents, tags },
) {
  const post = new Post({
    title,
    ingredients,
    imageUrl,
    author: userId,
    contents,
    tags,
  })
  return await post.save()
}

async function listPosts(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  const direction = sortOrder === 'ascending' ? 1 : -1
  const sortField = ['createdAt', 'updatedAt', 'likeCount'].includes(sortBy)
    ? sortBy
    : 'createdAt'

  return await Post.aggregate([
    { $match: query },
    { $addFields: { likeCount: { $size: { $ifNull: ['$likes', []] } } } },
    { $sort: { [sortField]: direction, _id: direction } },
    { $project: { likes: 0 } },
  ])
}
export async function listAllPosts(options) {
  return await listPosts({}, options)
}
export async function listPostsByAuthor(authorUsername, options) {
  const user = await User.findOne({ username: authorUsername })
  if (!user) return []
  return await listPosts({ author: user._id }, options)
}

export async function listPostsByTag(tags, options) {
  return await listPosts({ tags }, options)
}
export async function getPostById(postId) {
  return await Post.findById(postId)
}

export async function likePost(userId, postId) {
  return await Post.findByIdAndUpdate(postId, {
    $addToSet: { likes: userId },
  })
}

export async function updatePost(
  userId,
  postId,
  { title, ingredients, imageUrl, contents, tags },
) {
  return await Post.findOneAndUpdate(
    { _id: postId, author: userId },
    { $set: { title, ingredients, imageUrl, contents, tags } },
    { new: true },
  )
}
export async function deletePost(userId, postId) {
  return await Post.deleteOne({ _id: postId, author: userId })
}
