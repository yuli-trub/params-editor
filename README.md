# Parameter Editor

A small React + TypeScript component from a take-home assignment (2025): an editor
for a product's parameters, where each parameter is rendered as an input and
`getModel()` returns the current values.

## What it does

- Renders one input per parameter from `params[]`
- Pre-fills values from `model.paramValues[]`
- Keeps the model in sync as the user types
- `getModel()` returns the updated model in the same shape it received

The whole solution is in `src/main.tsx`, as the assignment asked for a single file.

## Getting started

```sh
npm install
npm run dev        # http://localhost:5173
```

Edit the values and press **Log model**: the updated model appears in the browser
console.
