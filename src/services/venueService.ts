import { db } from './firebase';
import { ref, onValue, set, push, serverTimestamp } from 'firebase/database';

export interface VenueNode {
    id: string;
    name: string;
    crowdCount: number;
    staffCount: number;
    avgWaitTime: number; // Formula: crowdCount / (staffCount * serviceRate)
    lastUpdated: number;
}

export interface SystemConfig {
    mode: 'live' | 'layout';
    attendeeVisibility: 'restricted' | 'full';
    lastUpdated: number;
}

export interface Incident {
    id?: string;
    description: string;
    category: string;
    urgency: string;
    location: string;
    status: 'pending' | 'resolved';
    timestamp: any;
}

/**
 * Shared Brain: Listens for venue-wide gate updates
 */
export const listenToVenueState = (callback: (nodes: VenueNode[]) => void) => {
    const venueRef = ref(db, 'venue/nodes');
    return onValue(venueRef, (snapshot) => {
        if (snapshot.exists()) {
            const data = snapshot.val();
            callback(Object.values(data));
        } else {
            callback([]);
        }
    });
};

/**
 * Report Incident: Pushes new reports to the shared pool
 */
export const reportIncident = async (incident: Omit<Incident, 'timestamp' | 'status'>) => {
    const incidentsRef = ref(db, 'incidents');
    const newIncidentRef = push(incidentsRef);
    return set(newIncidentRef, {
        ...incident,
        status: 'pending',
        timestamp: serverTimestamp()
    });
};

/**
 * Broadcast Emergency: Triggers global alert
 */
export const triggerEmergency = (message: string) => {
    return set(ref(db, 'emergency'), {
        active: true,
        message,
        timestamp: serverTimestamp()
    });
};

/**
 * Global Configuration: Syncs modes and visibility
 */
export const syncSystemConfig = (config: Omit<SystemConfig, 'lastUpdated'>) => {
    return set(ref(db, 'system/config'), {
        ...config,
        lastUpdated: Date.now()
    });
};

export const listenToSystemConfig = (callback: (config: SystemConfig) => void) => {
    const configRef = ref(db, 'system/config');
    return onValue(configRef, (snapshot) => {
        if (snapshot.exists()) {
            callback(snapshot.val());
        } else {
            callback({ mode: 'layout', attendeeVisibility: 'restricted', lastUpdated: Date.now() });
        }
    });
};
