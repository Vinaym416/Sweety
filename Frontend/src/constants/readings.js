export const SLOTS = [
    { id: 'morning_fasting', label: 'Morning (fasting)', defaultTime: '07:00' },
    { id: 'after_breakfast', label: 'After breakfast', defaultTime: '09:30' },
    { id: 'after_lunch', label: 'After lunch', defaultTime: '14:30' },
    { id: 'after_dinner', label: 'After dinner', defaultTime: '21:30' },
];
export const SLOT_IDS = SLOTS.map((s) => s.id);
export function getSlotLabel(id) {
    return SLOTS.find((s) => s.id === id)?.label ?? id;
}
export const GLUCOSE_MIN = 40;
export const GLUCOSE_MAX = 600;
export const MAX_READINGS_PER_DAY = 4;
export const GLUCOSE_UNIT = 'mg/dl';
