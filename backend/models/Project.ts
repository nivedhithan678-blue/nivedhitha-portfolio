/**
 * Mongoose Schema & Model for Portfolio Projects
 *
 * Every project displayed in the Projects section is stored as a document
 * in the "projects" collection inside MongoDB.
 */

import mongoose, { Schema, type InferSchemaType } from 'mongoose';

export const PROJECT_CATEGORIES = [
  'Python & Data Science',
  'Algorithms & Problem Solving',
  'Programming Practice',
  'Artificial Intelligence',
] as const;

const repositoryLinkSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      enum: PROJECT_CATEGORIES,
    },
    summary: {
      type: String,
      required: [true, 'Short project summary is required'],
      trim: true,
      maxlength: [260, 'Summary cannot exceed 260 characters'],
    },
    description: {
      type: String,
      required: [true, 'Detailed project description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    techStack: {
      type: [String],
      required: true,
      validate: {
        validator: (items: string[]) => Array.isArray(items) && items.length > 0,
        message: 'At least one focus area must be listed in techStack',
      },
    },
    highlights: {
      type: [String],
      default: [],
    },
    repositories: {
      type: [repositoryLinkSchema],
      default: [],
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    githubUrl: {
      type: String,
      default: '',
      trim: true,
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
    },
    year: {
      type: String,
      required: [true, 'Project year is required'],
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'projects',
  }
);

export type ProjectDocument = InferSchemaType<typeof projectSchema>;

export const Project =
  mongoose.models.Project || mongoose.model('Project', projectSchema);
