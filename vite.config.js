import tailwind from "@tailwindcss/vite";
export default {
  root: "frontend",
  build: { outDir: "../dist", emptyOutDir: true },
  plugins: [tailwind()],
};
