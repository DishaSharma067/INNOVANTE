import express from 'express';
 import { env } from './config/env.js';
  import apiRouter from './routes/index.js';
  
  const app = express(); 

  app.use(express.json()); 
 
    app.use(env.apiPrefix, apiRouter); 
 
    app.use((req, res) =>
   {  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,  
});
});

app.use((error, req, res, next) => { 
    console.error(error);  return res.status(error.statusCode || 500).json({ 
        success: false,
        message: error.message || 'Internal server error', 
    });
});
export default app;