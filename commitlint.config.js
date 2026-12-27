// 형식: '타입: 변경 내용'
export default {
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "refactor", "style", "docs", "test", "chore"],
    ],
    "type-empty": [2, "never"],
    "subject-empty": [2, "never"],
  },
};
