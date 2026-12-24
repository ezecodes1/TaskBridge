import { taskbridgeGuard } from "../src/taskbridge.mjs";
import assert from "node:assert/strict";

assert.equal(taskbridgeGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(taskbridgeGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("TaskBridge guard OK");
