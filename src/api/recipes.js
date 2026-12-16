const recipeUrl = '/api/v1/recipes'

async function request(url, options) {
  const response = await fetch(url, options)
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(
      body?.error ?? `Recipe request failed (HTTP ${response.status}).`,
    )
  }
  if (response.status === 204) return
  return response.json()
}

export function listRecipes() {
  return request(recipeUrl)
}

export function saveRecipe(token, recipe, id) {
  return request(id ? `${recipeUrl}/${id}` : recipeUrl, {
    method: id ? 'PATCH' : 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(recipe),
  })
}

export function deleteRecipe(token, id) {
  return request(`${recipeUrl}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
}
