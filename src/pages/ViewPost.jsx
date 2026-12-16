import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { Post } from '../components/Post.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { getPostById, likePost } from '../api/posts.js'

export function ViewPost() {
  const { postId } = useParams()
  const [token] = useAuth()
  const queryClient = useQueryClient()

  const postQuery = useQuery({
    queryKey: ['posts', 'detail', postId],
    queryFn: () => getPostById(postId),
  })

  const likeMutation = useMutation({
    mutationFn: () => likePost(token, postId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  })

  return (
    <main>
      <Header />
      <Link to='/'>Back to recipes</Link>
      {postQuery.isPending && <p>Loading recipe…</p>}
      {postQuery.isError && <p role='alert'>{postQuery.error.message}</p>}
      {postQuery.data && (
        <>
          <Post {...postQuery.data} fullPost />
          {token && (
            <button
              type='button'
              disabled={likeMutation.isPending}
              onClick={() => likeMutation.mutate()}
            >
              Like
            </button>
          )}
          {likeMutation.isError && (
            <p role='alert'>{likeMutation.error.message}</p>
          )}
        </>
      )}
    </main>
  )
}
