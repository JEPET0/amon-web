import test from "node:test";
import assert from "node:assert/strict";

import { enviarAuditoria } from "../src/aplicacion/servicios/enviarAuditoria.js";

test("solicita respuesta JSON al enviar la auditoria", async () => {
  let capturedOptions;

  await assert.rejects(
    enviarAuditoria({
      payload: { access_key: "test-key" },
      fetchImpl: async (_url, options) => {
        capturedOptions = options;

        return new Response(
          JSON.stringify({ success: false, message: "fallo esperado" }),
          {
            status: 400,
            headers: { "content-type": "application/json" },
          },
        );
      },
    }),
    /fallo esperado/,
  );

  assert.equal(capturedOptions.headers.Accept, "application/json");
  assert.equal(capturedOptions.headers["Content-Type"], "application/json");
});

test("acepta respuestas HTML correctas sin romper el flujo", async () => {
  const result = await enviarAuditoria({
    payload: { access_key: "test-key" },
    fetchImpl: async () =>
      new Response("<html><body>ok</body></html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      }),
  });

  assert.equal(result.success, true);
});
