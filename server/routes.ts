import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import * as XLSX from "xlsx";
import { insertExcelFileSchema } from "@shared/schema";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

export function registerRoutes(app: Express): Server {
  app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        console.error("Upload failed: No file provided");
        return res.status(400).json({ message: "No file uploaded" });
      }

      console.log(`Processing file: ${req.file.originalname}`);

      const workbook = XLSX.read(req.file.buffer);
      const data: Record<string, unknown[]> = {};
      const template: Record<string, unknown> = {};
      const errorData: Record<string, unknown> = {};

      workbook.SheetNames.forEach(sheetName => {
        console.log(`Processing sheet: ${sheetName}`);
        const sheet = workbook.Sheets[sheetName];
        data[sheetName] = XLSX.utils.sheet_to_json(sheet);
        template[sheetName] = {
          formulae: sheet["!formulae"] || [],
          merges: sheet["!merges"] || [],
          cols: sheet["!cols"] || [],
          rows: sheet["!rows"] || []
        };
      });

      const file = await storage.createFile({
        name: req.file.originalname,
        data,
        template,
        errorData,
        mapping: {}
      });

      console.log(`File processed successfully: ${file.id}`);
      res.json(file);
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Error processing file" 
      });
    }
  });

  app.get("/api/files", async (req, res) => {
    const files = await storage.listFiles();
    res.json(files);
  });

  app.get("/api/files/:id", async (req, res) => {
    const file = await storage.getFile(parseInt(req.params.id));
    if (!file) return res.status(404).json({ message: "File not found" });
    res.json(file);
  });

  app.patch("/api/files/:id", async (req, res) => {
    try {
      const updates = insertExcelFileSchema.partial().parse(req.body);
      const file = await storage.updateFile(parseInt(req.params.id), updates);
      res.json(file);
    } catch (error) {
      console.error('Update error:', error);
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}