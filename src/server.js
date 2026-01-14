import express from "express";

const app = express();
app.use(express.json({ limit: "5mb" }));

// ✅ Healthcheck Railway
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "mcp-n8n-cerveau" });
});

/**
 * ✅ MCP HTTP façade (simple)
 * n8n appellera ces endpoints.
 */

// Prompts (placeholder)
app.get("/v1/prompts/architecte", (_req, res) => {
  res.json({
    name: "architecte",
    version: "1.0.0",
    prompt:
      "Tu es un architecte n8n. Tu produis un plan JSON clair. Réponds uniquement en JSON."
  });
});

app.get("/v1/prompts/generateur", (_req, res) => {
  res.json({
    name: "generateur",
    version: "1.0.0",
    prompt:
      "Tu génères un workflow n8n en JSON importable. Réponds uniquement en JSON."
  });
});

// Validation (placeholder)
app.post("/v1/validate", (req, res) => {
  const wf = req.body?.workflow;
  if (!wf || typeof wf !== "object") {
    return res.status(400).json({ valid: false, errors: ["Missing workflow object"], warnings: [] });
  }
  if (!wf.name) {
    return res.json({ valid: false, errors: ["workflow.name missing"], warnings: [] });
  }
  if (!Array.isArray(wf.nodes)) {
    return res.json({ valid: false, errors: ["workflow.nodes must be an array"], warnings: [] });
  }
  if (!wf.connections || typeof wf.connections !== "object") {
    return res.json({ valid: false, errors: ["workflow.connections must be an object"], warnings: [] });
  }

  return res.json({ valid: true, errors: [], warnings: [] });
});

// Repair (placeholder)
app.post("/v1/repair", (req, res) => {
  const wf = req.body?.workflow;
  if (!wf || typeof wf !== "object") {
    return res.status(400).json({ repaired: false, error: "Missing workflow object" });
  }

  const repaired = { ...wf };
  if (!repaired.name) repaired.name = "Repaired - Workflow";
  if (!Array.isArray(repaired.nodes)) repaired.nodes = [];
  if (!repaired.connections || typeof repaired.connections !== "object") repaired.connections = {};

  res.json({
    repaired: true,
    workflow: repaired,
    patchNotes: ["Filled missing fields when needed"]
  });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`[mcp-n8n-cerveau] listening on port ${port}`);
});
