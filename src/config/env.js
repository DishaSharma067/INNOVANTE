import dotenv from 'dotenv';
 dotenv.config();
  const requiredVariables = ['PORT', 'API_PREFIX'];
   for (const variable of requiredVariables) {  if (!process.env[variable]) {    throw new Error(`Missing required environment variable: ${variable}`); 
 }
 }
  export const env = {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT) || 5000, 
    apiPrefix: process.env.API_PREFIX || '/api/v1', };