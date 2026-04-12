//this file contains the code to set up the Express server, including middleware for CORS and JSON parsing, as well as routes for machines and bookings. 
//It also includes error handling middleware to catch and respond to any errors that occur during request processing.
import express from 'express';
import bookingRoutes from './routes/bookingRoutes.js';
import machineRoutes from './routes/machineRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import cors from 'cors';    

const app = express();

app.use(cors());
app.use(express.json());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/machines', machineRoutes);
app.use('/api/bookings', bookingRoutes);

//Error handling middleware
app.use(errorHandler);  

export default app;