import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Mock data for Pros
  let pros = [
    { id: "1", name: "John Plumber", category: "Plumber", rating: 4.9, price: 50, lat: 37.7749, lng: -122.4194, status: "available" },
    { id: "2", name: "Alice Electric", category: "Electrician", rating: 4.8, price: 65, lat: 37.7849, lng: -122.4094, status: "available" },
    { id: "3", name: "Emergency Fix", category: "Emergency", rating: 5.0, price: 100, lat: 37.7649, lng: -122.4294, status: "available" },
    { id: "4", name: "Bob Builder", category: "Handyman", rating: 4.7, price: 45, lat: 37.7549, lng: -122.4394, status: "available" },
  ];

  let jobs = [
    { id: "j1", title: "Leaking Pipe", status: "pro-en-route", proId: "1", userId: "u1", price: 120 },
    { id: "j2", title: "Short Circuit", status: "completed", proId: "2", userId: "u1", price: 85 },
  ];

  // API Routes
  app.get("/api/pros", (req, res) => {
    const { category } = req.query;
    if (category) {
      return res.json(pros.filter(p => p.category.toLowerCase() === (category as string).toLowerCase()));
    }
    res.json(pros);
  });

  app.get("/api/jobs", (req, res) => {
    res.json(jobs);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Socket.io for real-time tracking
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Simulate Pro movement
    socket.on("track-pro", (proId) => {
      const interval = setInterval(() => {
        const proIndex = pros.findIndex(p => p.id === proId);
        if (proIndex !== -1) {
          // Move towards a target (simulated user location 37.7749, -122.4194)
          const targetLat = 37.7749;
          const targetLng = -122.4194;
          
          pros[proIndex].lat += (targetLat - pros[proIndex].lat) * 0.1 + (Math.random() - 0.5) * 0.0005;
          pros[proIndex].lng += (targetLng - pros[proIndex].lng) * 0.1 + (Math.random() - 0.5) * 0.0005;
          
          socket.emit("pro-location", { 
            id: proId, 
            lat: pros[proIndex].lat, 
            lng: pros[proIndex].lng,
            status: pros[proIndex].status 
          });
        }
      }, 2000);

      socket.on("disconnect", () => {
        clearInterval(interval);
      });
    });

    socket.on("update-job-status", ({ jobId, status }) => {
      const job = jobs.find(j => j.id === jobId);
      if (job) {
        job.status = status;
        io.emit("job-updated", job);
      }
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
