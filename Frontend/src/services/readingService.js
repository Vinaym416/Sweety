import { SLOTS } from '@/constants/readings';
import { todayISO } from '@/utils/date';
import { validateReading } from '@/utils/readingRules';
import { ApiError, USE_MOCK, mockDelay, request } from './api';
import { getCurrentUserId } from './authService';
import { loadDb, newId, saveDb } from './mock/mockDb';
const slotOrder = (slot) => SLOTS.findIndex((s) => s.id === slot);
const sortReadings = (list) => [...list].sort((a, b) => (a.date === b.date ? slotOrder(a.slot) - slotOrder(b.slot) : a.date.localeCompare(b.date)));
function recordedAtFor(date, slot) {
    if (date === todayISO())
        return new Date().toISOString();
    const time = SLOTS.find((s) => s.id === slot)?.defaultTime ?? '12:00';
    return new Date(`${date}T${time}:00`).toISOString();
}
function throwIfInvalid(errors) {
    if (Object.keys(errors).length > 0) {
        throw new ApiError(errors.form || 'Please fix the highlighted fields.', 422, errors);
    }
}
// GET /readings?from=YYYY-MM-DD&to=YYYY-MM-DD
export async function getReadingsInRange(from, to) {
    if (!USE_MOCK)
        return request('/readings', { params: { from, to } });
    await mockDelay();
    const userId = getCurrentUserId();
    const { readings } = loadDb();
    return sortReadings(readings.filter((r) => r.userId === userId && r.date >= from && r.date <= to));
}
export async function getReadingsPage(from, to, page = 1, limit = 20) {
    if (!USE_MOCK)
        return request('/readings', { params: { from, to, page, limit } });
    await mockDelay();
    const userId = getCurrentUserId();
    const { readings } = loadDb();
    const filtered = sortReadings(readings.filter((r) => r.userId === userId && r.date >= from && r.date <= to));
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    return {
        data: filtered.slice(start, start + limit),
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNext: page < totalPages,
            hasPrevious: page > 1 && total > 0,
        },
    };
}
export function getReadingsByDate(date) {
    return getReadingsInRange(date, date);
}
// POST /readings
export async function createReading({ date, slot, value }) {
    const payload = { date, slot, value: Number(value) };
    if (!USE_MOCK)
        return request('/readings', { method: 'POST', body: payload });
    await mockDelay();
    const userId = getCurrentUserId();
    const db = loadDb();
    const sameDay = db.readings.filter((r) => r.userId === userId && r.date === date);
    throwIfInvalid(validateReading({ date, slot, value }, sameDay));
    const reading = { id: newId('r'), userId, ...payload, recordedAt: recordedAtFor(date, slot) };
    db.readings.push(reading);
    saveDb(db);
    return reading;
}
// PUT /readings/:id
export async function updateReading(id, { date, slot, value }) {
    const payload = { date, slot, value: Number(value) };
    if (!USE_MOCK)
        return request(`/readings/${id}`, { method: 'PUT', body: payload });
    await mockDelay();
    const userId = getCurrentUserId();
    const db = loadDb();
    const index = db.readings.findIndex((r) => r.id === id && r.userId === userId);
    if (index === -1)
        throw new ApiError('This reading no longer exists.', 404);
    const sameDay = db.readings.filter((r) => r.userId === userId && r.date === date);
    throwIfInvalid(validateReading({ date, slot, value }, sameDay, { editingId: id }));
    const existing = db.readings[index];
    const changedSlotOrDate = existing.date !== date || existing.slot !== slot;
    const updated = {
        ...existing,
        ...payload,
        recordedAt: changedSlotOrDate ? recordedAtFor(date, slot) : existing.recordedAt,
    };
    db.readings[index] = updated;
    saveDb(db);
    return updated;
}
// DELETE /readings/:id
export async function deleteReading(id) {
    if (!USE_MOCK)
        return request(`/readings/${id}`, { method: 'DELETE' });
    await mockDelay();
    const userId = getCurrentUserId();
    const db = loadDb();
    const before = db.readings.length;
    db.readings = db.readings.filter((r) => !(r.id === id && r.userId === userId));
    if (db.readings.length === before)
        throw new ApiError('This reading no longer exists.', 404);
    saveDb(db);
    return null;
}
