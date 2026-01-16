# Control Plane Contract

This document defines the interface between the X-Agent "Control Plane" and the Skills "Execution Plane".

## 1. X-Agent Output Schema (The "Response")
All X-Agents must emit XML following this exact section order for deterministic parsing by the orchestrator.

```xml
<Output>
  <Plan>High-level intent</Plan>
  <RoutingDecision>
    <RuleId>matched_rule_id</RuleId>
    <Reason>keywords_matched</Reason>
  </RoutingDecision>
  <ToolCalls>
    <!-- One or more tool calls -->
  </ToolCalls>
  <GateResults>
    <!-- Pass/Fail status of gates -->
  </GateResults>
  <Artifacts>
    <!-- List of produced file paths -->
  </Artifacts>
  <Summary>Human-readable outcome</Summary>
  <NextStep>Action for orchestrator (e.g., EXIT, WAIT)</NextStep>
</Output>
```

## 2. Skill Invocation Envelope (ToolCalls)
When an X-Agent invokes a skill, it constructs a ToolCall object:

```json
{
  "plugin": "plugin_id (e.g., media)",
  "action": "ACTION_NAME (e.g., BATCH_OPTIMIZE)",
  "args": {
    "dry_run": true,
    "target": "path/to/target",
    "param_1": "value"
  }
}
```

## 3. Skill Result Envelope
Skills MUST return a structured object. `report_path` or `artifacts` is MANDATORY for gate validation.

```json
{
  "status": "SUCCESS | FAILURE",
  "data": {
    "key_metric": 123
  },
  "report_path": "reports/specific-tool-output.json",
  "artifacts": ["list", "of", "files"]
}
```

## 4. Semantics & Escalation

| Status | Meaning | Orchestrator Action |
| :--- | :--- | :--- |
| **PASS** | Gates cleared, work done. | Proceed to next agent/step. |
| **BLOCK** | Gates failed (safety/policy). | Halt workflow. Do not retry. |
| **ESCALATE** | Logic exception or non-fatal fail. | Notify human. Optional retry. |
| **FAIL** | Execution error (crash). | Halt workflow. |

## 5. Artifact Naming
*   **Audit Reports:** `reports/audit-{type}-{timestamp}.json`
*   **Optimization Logs:** `reports/optimize-{scope}-{timestamp}.json`
*   **Validation Reports:** `reports/validation-{workflow}-{timestamp}.json`
