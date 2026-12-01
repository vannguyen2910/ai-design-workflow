// The week checklist's ticks, kept in the learner's own browser. Storage can be blocked (private window,
// cleared site data): then ticks simply don't survive a reload.
export const storageKey = (lesson, title) => `week:${lesson}:${title}`;

export function readTick(storage, key) {
	try {
		return storage.getItem(key) === '1';
	} catch {
		return false;
	}
}

export function writeTick(storage, key, on) {
	try {
		if (on) storage.setItem(key, '1');
		else storage.removeItem(key);
	} catch {
		// nothing to recover: the box stays ticked for this visit
	}
}
