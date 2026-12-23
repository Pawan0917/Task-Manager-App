const fs = require("node:fs");
const path = require("node:path");

try {
  const input = JSON.parse(fs.readFileSync(0, "utf8"));

  const toolName = String(input.tool_name || "unknown");
  const toolResponse = input.tool_response;

  const responseText =
    typeof toolResponse === "string"
      ? toolResponse
      : JSON.stringify(toolResponse ?? "");

  const possibleFailure =
    /\b(error|failed|failure|exception)\b/i.test(responseText);

  const status = possibleFailure
    ? "POSSIBLE_FAILURE"
    : "COMPLETED";

  const timestamp = new Date().toISOString();

  // Store audit evidence outside the application source.
  const logDirectory = path.join(
    process.cwd(),
    ".github",
    "hook-logs"
  );

  fs.mkdirSync(logDirectory, { recursive: true });

  const logFile = path.join(
    logDirectory,
    "post-tool-audit.log"
  );

  fs.appendFileSync(
    logFile,
    JSON.stringify({
      timestamp,
      hook: "PostToolUse",
      tool: toolName,
      status
    }) + "\n"
  );

  const message =
    `PostToolUse audit: ${toolName} completed. ` +
    `Status: ${status}. Audit record saved.`;

  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PostToolUse",
      additionalContext: message
    }
  }));

} catch (error) {
  console.error(
    "PostToolUse audit error:",
    error.message
  );
  process.exitCode = 1;
}