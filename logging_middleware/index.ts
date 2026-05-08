import { Stack, Level, Package, LogPayload, LogResponse } from './types';
import dotenv from 'dotenv';

dotenv.config();

// const LOG_API_URL = process.env.LOG_API_URL || 'http://localhost:4000/error-log-api';
const LOG_API_URL = 'http://4.224.186.213/evaluation-service/logs'
//The following is the reusable log function to capture application lifecycle events
export const Log = async (
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string
): Promise<LogResponse | null> => {
  const payload: LogPayload = {
    stack,
    level,
    package: pkg,
    message,
  };

  try {
    const response = await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Logging Service Error]: ${response.status} - ${errorText}`);
      return null;
    }

    const data: LogResponse = await response.json();
    return data;
  } catch (error) {
    console.error('[Logging Service Network Error]:', error);
    return null;
  }
};