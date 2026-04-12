import express from 'express';
import { getAllMachines } from '../controllers/machineController.js';

const router = express.Router();

// GET /api/machines
router.get('/', getAllMachines);

export default router;