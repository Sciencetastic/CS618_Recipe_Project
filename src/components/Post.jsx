import PropTypes from 'prop-types'
import { User } from './User.jsx'
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { jwtDecode } from 'jwt-decode'
import { useAuth } from '../contexts/AuthContext.jsx'
import { deletePost } from '../api/posts.js'
import { CreatePost } from './CreatePost.jsx'
import { Link } from 'react-router-dom'

export function Post({
  _id,
  title,
  contents,
  ingredients = [],
  imageUrl,
  author,
  fullPost = false,
  likeCount = 0,
}) {
  //This is where I display the like count beside the author.

  const [token] = useAuth()
  const [editing, setEditing] = useState(false)
  const queryClient = useQueryClient()
  const isOwner = token && jwtDecode(token).sub === author

  const deletion = useMutation({
    mutationFn: () => deletePost(token, _id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  })

  //On the homepage, clicking the recipe title opens its detail page.

  return (
    <article>
      <h3>{fullPost ? title : <Link to={`/posts/${_id}`}>{title}</Link>}</h3>

      {imageUrl && <img src={imageUrl} alt={title} width={300} />}
      <div>{contents}</div>
      {ingredients.length > 0 && (
        <div>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      )}

      <p>
        {author && (
          <>
            <em>
              Written by <User id={author} />
            </em>
            {' · '}
          </>
        )}
        {/* Each recipe card receives its like count from the backend. The component uses zero as a fallback. */}
        {likeCount} {likeCount === 1 ? 'like' : 'likes'}
      </p>
      {isOwner && (
        <div>
          {editing ? (
            <CreatePost
              post={{ _id, title, contents, ingredients, imageUrl }}
              onDone={() => setEditing(false)}
            />
          ) : (
            <>
              <button type='button' onClick={() => setEditing(true)}>
                Edit
              </button>
              <button
                type='button'
                disabled={deletion.isPending}
                onClick={() => {
                  //if (window.confirm('Delete this recipe?'))
                  deletion.mutate()
                }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      )}
    </article>
  )
}

Post.propTypes = {
  _id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.arrayOf(PropTypes.string),
  imageUrl: PropTypes.string,
  contents: PropTypes.string,
  author: PropTypes.string,
  fullPost: PropTypes.bool,
  likeCount: PropTypes.number,
}
