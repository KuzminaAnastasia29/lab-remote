export default [
  {
    files: ["**/*.js"],
    ignores: ["libs/**"],
    rules: {
      "no-unused-vars": "error",
      "semi": ["error", "always"]
    }
  }
];
