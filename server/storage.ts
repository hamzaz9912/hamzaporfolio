import mongoose, { Schema, Document } from "mongoose";
import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

// Mongoose schema for User
interface IUser extends Document {
  id: string;
  username: string;
  password: string;
}

const userSchema = new Schema<IUser>({
  id: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MongoStorage implements IStorage {
  private UserModel: mongoose.Model<IUser>;

  constructor() {
    const mongoUri = process.env.DATABASE_URL || "mongodb://localhost:27017/portfolio";
    mongoose.connect(mongoUri).catch((err: Error) => console.error('MongoDB connection error:', err));
    this.UserModel = mongoose.model<IUser>('User', userSchema);
  }

  async getUser(id: string): Promise<User | undefined> {
    const user = await this.UserModel.findOne({ id });
    if (!user) return undefined;
    return {
      id: user.id,
      username: user.username,
      password: user.password,
    };
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const user = await this.UserModel.findOne({ username });
    if (!user) return undefined;
    return {
      id: user.id,
      username: user.username,
      password: user.password,
    };
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user = new this.UserModel({
      id,
      username: (insertUser as any).username,
      password: (insertUser as any).password,
    });
    await user.save();
    return {
      id: user.id,
      username: user.username,
      password: user.password,
    };
  }
}

export const storage = new MongoStorage();
