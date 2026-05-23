import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
plugins: [react()],
resolve: {
alias: {
"@": path.resolve(__dirname, "./src"),
},
},

// 🔥 ADD THIS PART
server: {
proxy: {
"/api": {
target: "https://capstone-project-backend-6pvw.onrender.com",
changeOrigin: true,
secure: false,
},
},
},
});
