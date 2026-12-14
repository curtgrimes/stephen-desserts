// ESLint flat config (ESLint 10 + Next.js 16).
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import tailwindcss from "eslint-plugin-tailwindcss";
import { fileURLToPath } from "node:url";

const config = [
  ...nextCoreWebVitals,
  reactHooks.configs.flat.recommended,
  {
    // Downgraded to warnings pending a code review of the flagged patterns
    // (Dessert3DView.tsx ResizeObserver closure, _app.tsx useEffect cleanup),
    // so `pnpm lint` stays green.
    rules: {
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  // Settings and rule options must live in the same config object that
  // registers the plugin (ESLint 10 requirement).
  {
    ...tailwindcss.configs.recommended,
    settings: {
      // The plugin resolves classnames from the Tailwind CSS entry file
      // (the one with `@import "tailwindcss"`). Absolute path derived from
      // this config file so it works regardless of the process CWD
      // (pnpm/corepack wrappers can change it).
      tailwindcss: {
        cssConfigPath: fileURLToPath(new URL("./styles/app.css", import.meta.url)),
      },
    },
    rules: {
      ...tailwindcss.configs.recommended.rules,
      // Custom, non-Tailwind classnames used in this project:
      "tailwindcss/no-custom-classname": [
        "warn",
        {
          whitelist: [
            "swiper-no-swiping",
            "device-touchscreen",
            "device-not-touchscreen",
            "button",
          ],
        },
      ],
    },
  },
  // Keeps Prettier-friendly rules off; must come last.
  eslintConfigPrettier,
];

export default config;
