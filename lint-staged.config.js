export default {
  "*.{js,ts,tsx}": ["eslint --fix --no-warn-ignored", "prettier --write"],
  "*.{json,css,yml,yaml}": "prettier --write",
};
