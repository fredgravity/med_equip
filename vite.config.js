import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    // server: {
    //         host: '192.168.1.100', // Add this line
    //         hmr: {
    //             host: '192.168.1.100', // Add this line for hot module reloading
    //         },
    //     },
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
