import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  // server:{
  //   port: 8901,
  //   host: '0.0.0.0'
  // }
})




