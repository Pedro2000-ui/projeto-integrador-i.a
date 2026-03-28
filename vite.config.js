// Configs para o Servidor

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';


// Caminho para o diretório do projeto
const workingDirectory = process.cwd();

export default defineConfig({
    resolve: {
        // Podemos ter mais de um alias
        alias: {
            '@': path.resolve(workingDirectory, 'src'),
        },
    },
    plugins: [
        react(),
    ],
    server: {
        port: 5000,
    },
});