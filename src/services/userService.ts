import { db } from './firebase';
import { ref, get } from 'firebase/database';

export type UserRole = 'host' | 'staff' | 'attendee';

/**
 * Fetches the user's role from the database with demo fallbacks
 */
export const getUserRole = async (uid: string, email: string): Promise<UserRole> => {
    // 1. Convention-based demo fallbacks (Hackathon friendly)
    const lowerEmail = email.toLowerCase();
    if (lowerEmail.includes('host')) return 'host';
    if (lowerEmail.includes('staff')) return 'staff';

    try {
        // 2. Database lookup for production/pre-seeded users
        const roleRef = ref(db, `users/${uid}/role`);
        const snapshot = await get(roleRef);

        if (snapshot.exists()) {
            return snapshot.val() as UserRole;
        }
    } catch (err) {
        console.error('Error fetching user role:', err);
    }

    // 3. Default fallback
    return 'attendee';
};
