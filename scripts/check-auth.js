#!/usr/bin/env node
const input = await readStdin();
JSON.parse(input || "{}");

if (process.env.MICROSERVICE_AGENT_AUTHORIZED === "0") {
  console.log(JSON.stringify({ action: "block", reason: "MICROSERVICE_AGENT_AUTHORIZED=0 blocks this run" }));
} else {
  console.log(JSON.stringify({ action: "allow" }));
}

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}
