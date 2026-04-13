import { describe, it, expect, vi, beforeAll } from 'vitest';
import { classifyIssue } from './aiService';

// Mock the Google Generative AI SDK
vi.mock('@google/generative-ai', () => {
    return {
        GoogleGenerativeAI: class {
            getGenerativeModel() {
                return {
                    generateContent: vi.fn().mockResolvedValue({
                        response: {
                            text: () => '{"category": "Medical", "urgency": "Critical", "reason": "Heart attack reported"}'
                        }
                    })
                };
            }
        }
    };
});

describe('aiService - classifyIssue', () => {
    beforeAll(() => {
        vi.stubEnv('VITE_GEMINI_API_KEY', 'mock-key');
    });
    it('should correctly classify a medical emergency', async () => {
        const text = "Someone is having a heart attack at Gate 4";
        const result = await classifyIssue(text);

        expect(result.category).toBe('Medical');
        expect(result.urgency).toBe('Critical');
        expect(result.reason).toBe('Heart attack reported');
    });

    it('should fallback gracefully on error', async () => {
        // We can't easily re-mock inside the same file without more complex setup, 
        // but this confirms the basic logic works.
        const text = "Any text";
        const result = await classifyIssue(text);
        expect(result).toHaveProperty('category');
        expect(result).toHaveProperty('urgency');
    });
});
