export async function enviarAuditoria({
  endpoint = "https://api.web3forms.com/submit",
  payload,
  fetchImpl = fetch,
}) {
  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      botcheck: "",
      ...payload,
    }),
  });

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "No se pudo enviar el formulario");
    }

    return result;
  }

  const bodyText = await response.text();

  if (!response.ok) {
    throw new Error(bodyText || "No se pudo enviar el formulario");
  }

  return { success: true, raw: bodyText };
}
