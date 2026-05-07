/**
 * api.ts — central API base URL helper.
 *
 * In development, VITE_API_BASE_URL is empty and Vite's dev proxy
 * forwards /api/* to the local backend.
 *
 * In production (Vercel), set VITE_API_BASE_URL to the Railway backend
 * URL, e.g. https://playcousins-backend.up.railway.app
 *
 * Usage:  fetch(`${API_BASE}/api/modules`)
 */
export const API_BASE: string = import.meta.env.VITE_API_BASE_URL ?? ''
