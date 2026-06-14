import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      tanstackStart({
        server: { entry: "server" },
      }),
      
      nitro({
        preset: "vercel",
        vercel: {
          functions: {
            runtime: "nodejs22.x",
          },
        },
        output: {
          dir: ".vercel/output",
          publicDir: ".vercel/output/static",
          serverDir: ".vercel/output/functions/__server.func",
        },
      }),
      react(),
      tailwindcss(),
      tsconfigPaths(),
    ],
      ssr: {
        // Externalize client-only libs so the SSR bundler doesn't attempt to process
        // module-level "use client" directives inside node_modules.
        external: [
          '@tanstack/react-router',
          '@tanstack/react-query',
          'sonner',
          /@radix-ui\/.*/,
          /@tanstack\/react-query.*/,
          /@tanstack\/react-start.*/,
          /@tanstack\/start-.*/,
          /@tanstack\/.*/,
        ],
      },
    server: {
      proxy: {
        "/api": {
          target: env.VITE_API_URL || "http://localhost:5002",
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
