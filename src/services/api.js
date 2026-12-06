const API_URL = "https://jsonplaceholder.typicode.com";

export async function fetchUsers({ signal } = {}) {
  const response = await fetch(`${API_URL}/users`, { signal });

  if (!response.ok) {
    throw new Error(`Não foi possível carregar os usuários (${response.status}).`);
  }

  return response.json();
}
