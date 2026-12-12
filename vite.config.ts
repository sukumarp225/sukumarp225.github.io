import { sites } from '@openai/sites-vite-plugin';
import vinext from 'vinext';
import { defineConfig } from 'vite';

// This portfolio exports static HTML and does not need a Worker runtime.
export default defineConfig({
  plugins: [vinext(), sites()],
});
