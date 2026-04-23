# FlowForgeHR

## Overview

FlowForgeHR is a small React Flow prototype for HR workflow design. It lets you edit a preloaded `Employee Onboarding Flow`, tweak node-level config, and run a lightweight simulation with execution states on each step.

## Run locally

```bash
npm install
npm run dev
```

## Architecture

- **Zustand for state:** one central store for nodes, edges, selected node, automation list, and simulation state. For this size of project, it keeps prop drilling low without adding heavy structure.
- **React Flow for canvas:** handles drag/drop positioning, node connections, pan/zoom, minimap, and controls.
- **Node config approach:** each node carries `type`, `label`, `config`, and `executionState`; the side panel renders form components by node type instead of forcing one mega-generic form.

## Features

- Workflow canvas with custom node types (`start`, `task`, `approval`, `automated`, `end`)
- Node configuration panel with controlled forms
- Simulation panel with readable run logs
- Execution state tracking per node (`idle`, `running`, `completed`, `skipped`)
- Mock API layer with `GET /automations` and `POST /simulate`

## Design Decisions

- **Config-driven nodes:** keeps each node self-contained so the canvas and forms can both read/write the same shape.
- **Simplified simulation:** execution is intentionally linear from the start node, following first outgoing edge. That is enough to demo behavior without pretending this is a full workflow engine.
- **No over-engineering:** forms are intentionally a little different (task has richer inputs, approval/basic are leaner) because forcing a fully generic form system this early usually hurts readability.

## Limitations

- No persistence yet (refresh resets to seeded workflow)
- Validation is basic and mostly input-level
- Linear execution path only (not a complete DAG traversal engine)

## Future Improvements

- Conditional branching and rule-based transitions
- Real backend integration for workflow save/load + simulation
- Workflow versioning and run history
- Better simulation timeline UI (progress + per-step timestamps)
