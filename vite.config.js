import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration file
// Vite is a modern build tool that provides fast development server and optimized builds
// Benefits: Fast HMR, native ES modules, no bundling in dev mode, better performance than webpack
export default defineConfig({
  plugins: [react()] // Enable React plugin for JSX transformation and Fast Refresh
});