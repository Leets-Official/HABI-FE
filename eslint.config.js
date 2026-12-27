import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["build", ".react-router", "public/mockServiceWorker.js"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    // shadcn CLI가 만든 코드는 원본을 유지해 업데이트하기 쉽게 한다.
    files: ["app/components/ui/**"],
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
  prettier,
);
