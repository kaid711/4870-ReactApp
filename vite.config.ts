import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = 'https://github.com/kaid711/4870-ReactApp.git'; 


export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`, // Set the base path
});

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
