#!/usr/bin/env node
await readStdin();
console.log(JSON.stringify({ action: "allow" }));

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}
