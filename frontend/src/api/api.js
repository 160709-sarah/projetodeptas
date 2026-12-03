const BASE_URL = "http://localhost:3000";

async function requisicao(caminho, opcoes = {}) {
  const resposta = await fetch(
    `${BASE_URL}${caminho}`,
    {
      headers: {
        "Content-Type": "application/json",
      },
      ...opcoes,
    }
  );

  if (!resposta.ok) {
    throw new Error(
      `HTTP ${resposta.status}`
    );
  }

  if (resposta.status === 204) {
    return null;
  }

  return resposta.json();
}

export const apiGet = (url) =>
  requisicao(url, {
    method: "GET",
  });

export const apiPost = (url, body) =>
  requisicao(url, {
    method: "POST",
    body: JSON.stringify(body),
  });

export const apiPut = (url, body) =>
  requisicao(url, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const apiDelete = (url) =>
  requisicao(url, {
    method: "DELETE",
  });