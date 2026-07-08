#!/usr/bin/env node
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const input = JSON.parse(await readStdin());
const root = input.root;
const skip = new Set([".git", "node_modules", "dist", "coverage"]);
const lines = [];

walk(root);
console.log(lines.join("\n"));

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue;
    const path = join(dir, entry);
    lines.push(relative(root, path).replace(/\\/g, "/"));
    if (statSync(path).isDirectory()) walk(path);
  }
}

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}
