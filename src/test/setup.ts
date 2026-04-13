import { vi } from 'vitest';

// Mock import.meta.env
vi.stubGlobal('import', {
    meta: {
        env: {
            VITE_GEMINI_API_KEY: 'mock-api-key',
            VITE_FIREBASE_API_KEY: 'mock-firebase-key',
        }
    }
});
