import { createWaline } from '@waline/vercel';

export default createWaline({
  database: process.env.POSTGRES_URL,
});