/**
 * REST API Routes for Projects (/api/projects)
 *
 * Handles reading portfolio projects from MongoDB.
 * Includes input validation to guard against invalid query parameters.
 */

import { Router, type Request, type Response, type NextFunction } from 'express';
import mongoose from 'mongoose';
import { Project, PROJECT_CATEGORIES } from '../models/Project.ts';
import { ensureDatabaseConnected, isDatabaseConnected } from '../config/db.ts';
import { STARTER_PROJECTS } from '../data/starterProjects.ts';

const router = Router();

/**
 * Seeds starter project templates into MongoDB if the collection is currently empty.
 * This ensures a beginner sees working project cards immediately after connecting MongoDB.
 */
export async function seedProjectsIfEmpty(): Promise<void> {
  if (!isDatabaseConnected()) {
    return;
  }

  try {
    const existingCount = await Project.countDocuments();
    if (existingCount === 0) {
      await Project.insertMany(STARTER_PROJECTS);
      console.log(
        `[Database] Seeded ${STARTER_PROJECTS.length} coursework entries into MongoDB.`
      );
      return;
    }

    // If the database still contains only the initial placeholder templates, replace them with real coursework
    const legacyTemplateCount = await Project.countDocuments({
      slug: {
        $in: [
          'image-classification-model-template',
          'study-notes-nlp-assistant-template',
          'predictive-data-analytics-template',
          'matrix-data-structures-c-template',
        ],
      },
    });
    if (legacyTemplateCount > 0 && legacyTemplateCount === existingCount) {
      await Project.deleteMany({});
      await Project.insertMany(STARTER_PROJECTS);
      console.log(
        `[Database] Replaced placeholder templates with ${STARTER_PROJECTS.length} coursework entries.`
      );
    }
  } catch (error) {
    console.error('[Database] Could not seed coursework entries:', error);
  }
}

/**
 * GET /api/projects
 * Optional query parameter: ?category=AI%20%26%20ML
 * Returns all portfolio projects sorted by display order.
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rawCategory = req.query.category;

    // Validate category query parameter (must be a plain string if provided)
    if (rawCategory !== undefined && typeof rawCategory !== 'string') {
      res.status(400).json({
        error: 'Invalid category filter parameter.',
      });
      return;
    }

    const categoryFilter =
      rawCategory && rawCategory !== 'All' ? rawCategory.trim() : undefined;

    if (
      categoryFilter &&
      !PROJECT_CATEGORIES.includes(categoryFilter as (typeof PROJECT_CATEGORIES)[number])
    ) {
      res.status(400).json({
        error: `Unsupported category "${categoryFilter}". Allowed categories: ${PROJECT_CATEGORIES.join(', ')}.`,
      });
      return;
    }

    // Ensure MongoDB connection (or gracefully fall back to starter templates if unavailable)
    const dbStatus = await ensureDatabaseConnected();
    if (!dbStatus.connected) {
      const filteredStarter = categoryFilter
        ? STARTER_PROJECTS.filter((project) => project.category === categoryFilter)
        : STARTER_PROJECTS;

      res.json({
        projects: filteredStarter.map((project, index) => ({
          ...project,
          _id: `template-${index + 1}`,
        })),
        source: 'starter-template',
        databaseConnected: false,
      });
      return;
    }

    await seedProjectsIfEmpty();

    const query = categoryFilter ? { category: categoryFilter } : {};
    const projects = await Project.find(query)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    res.json({
      projects,
      source: 'mongodb',
      databaseConnected: true,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/projects/:id
 * Fetches a single project by MongoDB ObjectId or slug.
 */
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rawId = req.params.id;
    const id = typeof rawId === 'string' ? rawId.trim() : '';

    if (!id) {
      res.status(400).json({ error: 'Project ID or slug is required.' });
      return;
    }

    const dbStatus = await ensureDatabaseConnected();
    if (!dbStatus.connected) {
      const found = STARTER_PROJECTS.find((item) => item.slug === id);
      if (!found) {
        res.status(404).json({ error: 'Project not found.' });
        return;
      }
      res.json({ project: found, source: 'starter-template' });
      return;
    }

    const project = mongoose.Types.ObjectId.isValid(id)
      ? await Project.findById(id).lean()
      : await Project.findOne({ slug: id.toLowerCase() }).lean();

    if (!project) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }

    res.json({ project, source: 'mongodb' });
  } catch (error) {
    next(error);
  }
});

export default router;
