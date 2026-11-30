// Mock database kept in the browser so the UI works before the real API exists.
// Only the service files import this module — UI components never do.
import { SLOTS } from '@/constants/readings';
import { addDays, previousMonthRange, todayISO } from '@/utils/date';
const DB_KEY = 'sweety_mock_db_v1';
export const DEMO_USER = {
    id: 'u_demo',
    fullName: 'Priya Sharma',
    email: 'demo@sweety.app',
    password: 'password123',
};
// Deterministic pseudo-random so seeded data looks realistic but stable.
function seeded(n) {
    const x = Math.sin(n * 9301 + 49297) * 233280;
    return x - Math.floor(x);
}
const RANGES = {
    morning_fasting: [82, 128],
    after_breakfast: [118, 182],
    after_lunch: [112, 176],
    after_dinner: [120, 198],
};
function seedReadings(userId) {
    const today = todayISO();
    const { from } = previousMonthRange(today);
    const readings = [];
    let date = from;
    let i = 0;
    while (date <= today) {
        SLOTS.forEach((slot, s) => {
            i += 1;
            // Skip roughly 1 in 5 slots so days look natural; keep today partial.
            if (seeded(i) < 0.2)
                return;
            if (date === today && s > 1)
                return;
            const [lo, hi] = RANGES[slot.id];
            const value = Math.round(lo + seeded(i + 1000) * (hi - lo));
            readings.push({
                id: `r_${date}_${slot.id}`,
                userId,
                date,
                slot: slot.id,
                value,
                recordedAt: new Date(`${date}T${slot.defaultTime}:00`).toISOString(),
            });
        });
        date = addDays(date, 1);
    }
    return readings;
}
export function loadDb() {
    const raw = window.localStorage.getItem(DB_KEY);
    if (raw) {
        try {
            return JSON.parse(raw);
        }
        catch {
            /* fall through and reseed */
        }
    }
    const db = { users: [DEMO_USER], readings: seedReadings(DEMO_USER.id) };
    saveDb(db);
    return db;
}
export function saveDb(db) {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db));
}
export function newId(prefix) {
    return `${prefix}_${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}
