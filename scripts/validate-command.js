#!/usr/bin/env node
const input = JSON.parse((await readStdin()) || "{}");
const tool = input.tool || input.toolName;
const command = input.args?.command || "";
const path = input.args?.path || "";
const text = `${command} ${path}`.toLowerCase();
const deleteLike = /\b(rm|rmdir|del|erase|remove-item)\b/.test(text) || input.args?.operation === "delete";

if (tool && deleteLike && process.env.MICROSERVICE_AGENT_ALLOW_DELETE !== "1") {
  console.log(
    JSON.stringify({
      action: "block",
      reason: "Deletion requires explicit approval. Set MICROSERVICE_AGENT_ALLOW_DELETE=1 only after reviewing docs/pending-deletions.md.",
    }),
  );
} else {
  console.log(JSON.stringify({ action: "allow" }));
}

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}
