/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "MathHero.ai Backend is running" });
  });

  // Mock API for predictive questions
  app.get("/api/questions/predictive", (req, res) => {
    const { topic } = req.query;
    res.json({
      topic,
      questions: [
        {
          id: 'pred-1',
          content: `Likely WAEC question on ${topic}: ...`,
          options: ['A', 'B', 'C', 'D'],
          correctIndex: 0,
          explanation: 'Based on 5-year frequency analysis...'
        }
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
