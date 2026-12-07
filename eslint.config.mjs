import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
  {
    files: ["src/services/**/*.{ts,tsx}"],
    rules: {
      // services/ is framework-free: no React, no Zustand.
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "react", message: "services/ must not import React." },
            { name: "zustand", message: "services/ must not import Zustand." },
            {
              name: "next/navigation",
              message: "services/ must not navigate. Use hooks/app layer.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      // ui/ is presentational only.
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/stores/*", "@/services/*", "@/hooks/*"],
              message: "components/ui/ must stay presentational; pass props in.",
            },
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
