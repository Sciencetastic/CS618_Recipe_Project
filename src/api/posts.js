export const getPosts = async (queryParams) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/posts?` +
      new URLSearchParams(queryParams),
  )
  return await res.json()
}
export const createPost = async (token, post) => {
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(post),
  })
  if (!res.ok) throw new Error(`Failed to create post (HTTP ${res.status})`)
  return await res.json()
}

export const updatePost = async (token, postId, changes) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/posts/${postId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(changes),
    },
  )
  return await res.json()
}

export const deletePost = async (token, postId) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/posts/${postId}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    },
  )
  if (!res.ok) throw new Error(`Failed to delete recipe (HTTP ${res.status})`)
}

export const getPostById = async (postId) => {
  const url = `${import.meta.env.VITE_BACKEND_URL}/posts/${encodeURIComponent(
    postId,
  )}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Could not load recipe (HTTP ${res.status})`)
  return res.json()
}

export const likePost = async (token, postId) => {
  const url = `${import.meta.env.VITE_BACKEND_URL}/posts/${encodeURIComponent(
    postId,
  )}/like`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error(`Could not like recipe (HTTP ${res.status})`)
}
