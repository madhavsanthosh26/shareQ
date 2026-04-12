//this file contains the code to start the server and listen on a specified port. It also logs the url for checking the machines when the server starts. The PORT is taken from environment variables or defaults to 3000 if not specified.

import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Checking machines at: http://localhost:${PORT}/api/machines`);
});
