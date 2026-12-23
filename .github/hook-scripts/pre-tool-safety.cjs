const fs = require("node:fs");

function decide(input) {
  const tool = String(input.tool_name || "").toLowerCase();

  const readOnlyTools = new Set([
    "read",
    "readfile",
    "view",
    "search",
    "grep",
    "glob",
    "listfiles",
    "file_search"
  ]);

  if (readOnlyTools.has(tool)) {
    return "allow";
  }

  return "ask";
}

try {
  const input = JSON.parse(
    fs.readFileSync(0, "utf8")
  );

  const decision = decide(input);

  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: decision,
      permissionDecisionReason:
        decision !== "allow"
          ? "Task Manager safety policy: this tool is not approved for read-only analysis."
          : "Read-only tool permitted."
    }
  }));
} catch (error) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason:
        "Safety hook could not validate the tool request."
    }
  }));
}