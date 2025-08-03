import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // Add storage methods as needed for the application
}

export class MemStorage implements IStorage {
  // Memory storage implementation for the ThemeShop application
  constructor() {
    // Initialize storage
  }
}

export const storage = new MemStorage();
