import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext.jsx'
import { createPost } from '../api/posts.js'
import PropTypes from 'prop-types'
import { updatePost } from '../api/posts.js'
export function CreatePost({ post, onDone }) {
  const [title, setTitle] = useState(post?.title ?? '')
  const [contents, setContents] = useState(post?.contents ?? '')
  const [token] = useAuth()
  const [ingredients, setIngredients] = useState(
    post?.ingredients?.join('\n') ?? '',
  )
  const [imageUrl, setImageUrl] = useState(post?.imageUrl ?? '')

  const queryClient = useQueryClient()
  const createPostMutation = useMutation({
    mutationFn: async () => {
      const fields = {
        title: title.trim(),
        contents,
        ingredients: ingredients
          .split('\n')
          .map((ingredient) => ingredient.trim())
          .filter(Boolean),
        imageUrl: imageUrl.trim(),
      }

      if (!post) return createPost(token, fields)

      const savedPost = await updatePost(token, post._id, fields)
      if (!savedPost) throw new Error('This recipe could not be updated.')
      return savedPost
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      onDone?.()
    },
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    createPostMutation.mutate()
  }
  if (!token) return <div>Please log in to create new posts.</div>
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Title:
          <br />
          <input
            type='text'
            name='create-title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
      </div>
      <br />
      <label>
        Summary
        <br />
        <textarea
          value={contents}
          onChange={(e) => setContents(e.target.value)}
        />
      </label>
      <br />
      <label>
        Ingredients (one per line)
        <br />
        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
      </label>
      <br />
      <label>
        Image URL
        <br />
        <input
          type='url'
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />
      </label>

      <br />
      <input
        type='submit'
        value={
          createPostMutation.isPending
            ? 'Saving...'
            : post
              ? 'Save changes'
              : 'Create'
        }
        disabled={!title || createPostMutation.isPending}
      />

      {post && (
        <button type='button' onClick={onDone}>
          Cancel
        </button>
      )}

      {!post && createPostMutation.isSuccess ? (
        <>
          <br />
          Post created successfully!
        </>
      ) : null}
    </form>
  )
}

CreatePost.propTypes = {
  post: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    contents: PropTypes.string,
    ingredients: PropTypes.arrayOf(PropTypes.string),
    imageUrl: PropTypes.string,
  }),
  onDone: PropTypes.func,
}
