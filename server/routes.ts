import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import * as XLSX from "xlsx";
import sharp from "sharp";
import { createWorker } from 'tesseract.js';
import { promises as fs } from "fs";
import { insertExcelFileSchema } from "@shared/schema";
import path from "path";
import imageSize from "image-size";
import { processImage, type DocumentType } from "./utils/image-processor";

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
      const fileType = req.file.mimetype;
      let data: Record<string, unknown[]> = {};
      let template: Record<string, unknown> = {};
      let preview: string | undefined;

      if (fileType.includes('spreadsheet') || fileType === 'text/csv') {
        // Process Excel/CSV files
        const workbook = XLSX.read(req.file.buffer);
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
      } else if (fileType === 'text/plain') {
        // Process text files
        const content = req.file.buffer.toString('utf-8');
        const lines = content.split('\n').map(line => line.trim()).filter(Boolean);
        data = {
          content: lines.map(line => ({ text: line }))
        };
        template = { format: 'text' };
      } else if (fileType.startsWith('image/')) {
        // Process image with adaptive processing
        const { buffer: processedBuffer, documentType, metadata } = await processImage(req.file.buffer);

        // Create a thumbnail preview
        const thumbnailBuffer = await sharp(processedBuffer)
          .resize(300, 300, { fit: 'inside' })
          .toBuffer();

        preview = `data:${fileType};base64,${thumbnailBuffer.toString('base64')}`;

        try {
          // Initialize Tesseract worker
          const worker = await createWorker();

          try {
            // Recognize text with processed image
            const { data: { text, confidence } } = await worker.recognize(processedBuffer);

            // Split OCR text into lines and structure it
            const lines = text.split('\n')
              .map(line => line.trim())
              .filter(Boolean);

            // Structure the data to match Excel layout
            data = {
              OCR_Results: lines.map((line, index) => {
                // Try to parse the line into columns based on common patterns
                const columns = line.split(/\s{2,}|\t/); // Split by multiple spaces or tabs

                return {
                  Order_QTY: columns[0] || '1',
                  Type: columns[1] || '',
                  Description: columns[2] || '',
                  Price: columns[3] || '',
                  Length: columns[4] || '',
                  Voltage: columns[5] || '',
                  Notes: columns[6] || '',
                  line_number: index + 1,
                  raw_text: line,
                  confidence: Math.round(confidence || 0),
                  document_type: documentType
                };
              })
            };

            template = {
              originalSize: {
                width: metadata.width,
                height: metadata.height
              },
              metadata: {
                format: metadata.format,
                space: metadata.space,
                channels: metadata.channels,
                depth: metadata.depth,
                documentType
              }
            };
          } catch (error) {
            console.error('OCR processing error:', error);
            throw new Error('Failed to process image with OCR');
          } finally {
            await worker.terminate();
          }
        } catch (error) {
          console.error('OCR worker initialization error:', error);
          throw new Error('Failed to initialize OCR processing');
        }
      }

      const file = await storage.createFile({
        name: req.file.originalname,
        type: fileType,
        data,
        template,
        preview,
        errorData: {},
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