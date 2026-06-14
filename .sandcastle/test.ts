import { run, cursor } from "@ai-hero/sandcastle";
import { docker } from "@ai-hero/sandcastle/sandboxes/docker";

await run({
  agent: cursor("claude-opus-4-6"),
  sandbox: docker(),
  prompt: "Hello, how are you?",
});
