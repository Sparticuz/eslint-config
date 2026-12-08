import nextPlugin from "@next/eslint-plugin-next";
import unicornPlugin from "eslint-plugin-unicorn";
import { defineConfig } from "eslint/config";
import globals from "globals";

import { ConfigArray } from "./config-array.js";
import importConfig from "./configs/import.js";
import jsxA11yConfig from "./configs/jsxa11y.js";
import reactKitConfig from "./configs/react-kit.js";
import reactRefreshConfig from "./configs/react-refresh.js";
import reactConfigs from "./configs/react.js";
import { importStyles } from "./configs/unicorn.js";
import {
  JAVASCRIPT_FILES,
  JSX_FILES,
  NEXT_JS_FILES,
  TYPESCRIPT_FILES,
} from "./file-types.js";

const kitPlugin = reactKitConfig[0]?.plugins?.["@eslint-react/kit"];
if (!kitPlugin)
  throw new Error("@eslint-react/kit plugin not found in reactKitConfig");

export default new ConfigArray(
  defineConfig(
    ...reactConfigs,
    ...jsxA11yConfig,
    ...importConfig,
    ...reactKitConfig,
    ...reactRefreshConfig,
    {
      files: [...JAVASCRIPT_FILES, ...TYPESCRIPT_FILES],
      languageOptions: {
        globals: {
          ...globals.browser,
        },
      },
      name: "@sparticuz/eslint-config/react/browser-globals",
    },

    {
      extends: [
        nextPlugin.configs.recommended,
        nextPlugin.configs["core-web-vitals"],
      ],
    },

    {
      files: [...JAVASCRIPT_FILES, ...TYPESCRIPT_FILES],
      name: "@sparticuz/eslint-config/react",
      plugins: { unicorn: unicornPlugin },
      rules: {
        "@eslint-react/kit/function-component-definition": "warn",
        "import-x/no-default-export": "warn",
        "unicorn/import-style": [
          "error",
          { styles: { ...importStyles, react: { named: true } } },
        ],
      },
    },

    {
      files: TYPESCRIPT_FILES,
      name: "@sparticuz/eslint-config/react/typescript",
      rules: {
        "@typescript-eslint/no-misused-promises": [
          "error",
          { checksVoidReturn: { attributes: false } },
        ],
      },
    },

    {
      files: NEXT_JS_FILES,
      name: "@sparticuz/eslint-config/react/nextjs-overrides",
      rules: {
        "@eslint-react/kit/function-component-definition": "off",
        "import-x/no-default-export": "off",
        "unicorn/default-export-style": ["error", { functions: "inline" }],
      },
    },

    {
      files: ["*.config.ts", "*.config.js", "**/*.stories.*"],
      name: "@sparticuz/eslint-config/react/config-overrides",
      rules: {
        "import-x/no-default-export": "off",
      },
    },
    /**
     * These are for react files, not just nextjs files
     */
    {
      files: JSX_FILES,
      rules: {
        "unicorn/name-replacements": [
          "error",
          {
            replacements: {
              param: false,
              params: false,
              prev: false,
              prop: false,
              props: false,
              ref: false,
              refs: false,
            },
          },
        ],
      },
    },
  ),
);
