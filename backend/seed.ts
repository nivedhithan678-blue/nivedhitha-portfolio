/**
 * Standalone MongoDB Seed Script
 *
 * Run this command in your terminal to reset and populate the "projects"
 * collection with the starter project templates from backend/data/starterProjects.ts:
 *
 *   npm run seed
 */

import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.ts';
import { Project } from './models/Project.ts';
import { STARTER_PROJECTS } from './data/starterProjects.ts';

async function runSeed() {
  const status = await connectDatabase();

  if (!status.connected) {
    console.error('Seed aborted: could not connect to MongoDB.');
    console.error('Make sure MONGODB_URI is configured in your .env file.');
    process.exit(1);
  }

  try {
    await Project.deleteMany({});
    const inserted = await Project.insertMany(STARTER_PROJECTS);
    console.log(`Seed complete: inserted ${inserted.length} projects into MongoDB.`);
  } catch (error) {
    console.error('Failed to seed projects:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
