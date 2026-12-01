// Cat Millwood
// Date: 12/01/2026
// Class: N/A
// Assignment: GRADE//SHIFT Academic Analytics Application

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this project from its repository subpath.
  base: process.env.GITHUB_ACTIONS ? "/grade-shift/" : "/",
  plugins: [react()],
});