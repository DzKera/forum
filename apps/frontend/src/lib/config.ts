const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const uploadsUrl = process.env.NEXT_PUBLIC_UPLOADS_URL;

if (!apiUrl) throw new Error('NEXT_PUBLIC_API_URL не задан в .env.local');
if (!uploadsUrl) throw new Error('NEXT_PUBLIC_UPLOADS_URL не задан в .env.local');

export const API_URL = apiUrl;
export const UPLOADS_URL = uploadsUrl;
