import { excelFiles, type ExcelFile, type InsertExcelFile } from "@shared/schema";

export interface IStorage {
  getFile(id: number): Promise<ExcelFile | undefined>;
  listFiles(): Promise<ExcelFile[]>;
  createFile(file: InsertExcelFile): Promise<ExcelFile>;
  updateFile(id: number, file: Partial<InsertExcelFile>): Promise<ExcelFile>;
  deleteFile(id: number): Promise<void>;
}

export class MemStorage implements IStorage {
  private files: Map<number, ExcelFile>;
  private currentId: number;

  constructor() {
    this.files = new Map();
    this.currentId = 1;
  }

  async getFile(id: number): Promise<ExcelFile | undefined> {
    return this.files.get(id);
  }

  async listFiles(): Promise<ExcelFile[]> {
    return Array.from(this.files.values());
  }

  async createFile(insertFile: InsertExcelFile): Promise<ExcelFile> {
    const id = this.currentId++;
    const file = {
      id,
      ...insertFile,
      errorData: insertFile.errorData ?? {},
      mapping: insertFile.mapping ?? {}
    };
    this.files.set(id, file);
    return file;
  }

  async updateFile(id: number, updates: Partial<InsertExcelFile>): Promise<ExcelFile> {
    const file = await this.getFile(id);
    if (!file) throw new Error("File not found");

    const updatedFile = { ...file, ...updates };
    this.files.set(id, updatedFile);
    return updatedFile;
  }

  async deleteFile(id: number): Promise<void> {
    this.files.delete(id);
  }
}

export const storage = new MemStorage();