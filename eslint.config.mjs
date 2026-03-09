import { defineConfig } from "eslint/config";


export default defineConfig({
  root: true,
  extends: [
    'next',
    // oppure, se vuoi includere anche le web-vitals rules:
    'next/core-web-vitals',
    'eslint:recommended',
    'plugin:react/recommended',
  ],
  plugins: ['react'],
  settings: {
    // fa sì che eslint-plugin-react rilevi automaticamente la tua versione di React
    react: { version: 'detect' },
  },
  ignorePatterns: [
    // esclude tutti i CSS dal processo di linting
    '**/*.css',
  ]
  // { 
  //   files: ["**/*.{js,mjs,cjs,jsx}"], 
  //   plugins: { js }, 
  //   extends: ["js/recommended"] 
  // },
  // { 
  //   files: ["**/*.{js,mjs,cjs,jsx}"], 
  //   languageOptions: 
  //   { 
  //     globals: {...globals.browser, ...globals.node} 
  //   } 
  // },
  // pluginReact.configs.flat.recommended,
  // { 
  //   files: ["**/*.json"], 
  //   plugins: { json }, 
  //   language: "json/json",
  //    extends: ["json/recommended"] 
  // },
  // // { 
  // //   files: ["**/*.css"], 
  // //   plugins: { css }, 
  // //   language: "css/css", 
  // //   extends: ["css/recommended"] 
  // // },
  // {
  //   files: ["**/*.{js,mjs,cjs,jsx}"],
  //   rules: {
  //     "react/jsx-uses-react": "off",
  //     "react/react-in-jsx-scope": "off"
  //   }
  // }
});