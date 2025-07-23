import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    // server: {
    //     host: '0.0.0.0', // Accept connections from your LAN
    //     port: 5173,
    //     strictPort: true,
    //     cors: {
    //     origin: ['http://192.168.0.158:8000'], // Laravel dev server origin
    //     credentials: true,
    //     },
    // },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            "@": "/resources/js"
        }
    }
});
