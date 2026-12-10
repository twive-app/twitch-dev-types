// Prints the result of a `claude -p --output-format json` run into the GitHub Actions log: Claude's final answer, and
// every tool call that was denied as a warning annotation – a denied call means Claude tried something the tool list
// of the workflow doesn't allow (e.g. a command with a pipe), so the run went on without it. No dependencies –
// Node.js >= 22.
//
//   node scripts/claude-log.mjs <output.json>

import {readFile} from "node:fs/promises";

const [file] = process.argv.slice(2);

if (!file) {
    console.error("Usage: node claude-log.mjs <output.json>");
    process.exit(1);
}

/**
 * Escapes the message of a workflow command (`::warning::…`) so it stays on one line.
 *
 * @param {string} text The message
 * @returns {string}
 */
function escapeData(text) {
    return text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
}

let text;

try {
    text = await readFile(file, "utf8");
} catch {
    console.log(`::warning::Claude wrote no output (${file})`);
    process.exit(0);
}

let output;

try {
    output = JSON.parse(text);
} catch {
    // Not JSON – e.g. an error before the run started. Show it as it is.
    console.log(text);
    process.exit(0);
}

console.log(output.result ?? "");

const denials = output.permission_denials ?? [];

for (const {tool_name: tool, tool_input: input} of denials) {
    const detail = input?.command ?? input?.url ?? input?.file_path ?? JSON.stringify(input ?? {});
    console.log(`::warning title=Claude was denied ${tool}::${escapeData(String(detail).slice(0, 300))}`);
}

console.log(`\nTurns: ${output.num_turns ?? "?"} · denied tool calls: ${denials.length}`);

if (output.is_error) {
    console.log(`::warning::Claude ended with an error (${output.subtype ?? "unknown"})`);
}
