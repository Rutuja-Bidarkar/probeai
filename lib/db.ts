// import { CaseItem, CaseStatus, generateCaseSerialNumber, toISODateString } from './cases'

// const STORAGE_KEY = 'probeai_cases_store_v1'

// interface CaseStoreState {
// 	cases: CaseItem[]
// 	// Tracks per-day sequence count used for serial generation
// 	sequencesByDay: Record<string, number>
// }

// const memoryState: CaseStoreState = {
// 	cases: [],
// 	sequencesByDay: {},
// }

// function loadFromStorage(): void {
// 	if (typeof window === 'undefined') return
// 	try {
// 		const raw = window.localStorage.getItem(STORAGE_KEY)
// 		if (!raw) return
// 		const parsed = JSON.parse(raw) as CaseStoreState
// 		memoryState.cases = parsed.cases ?? []
// 		memoryState.sequencesByDay = parsed.sequencesByDay ?? {}
// 	} catch {
// 		// ignore corrupted storage
// 	}
// }

// function saveToStorage(): void {
// 	if (typeof window === 'undefined') return
// 	try {
// 		const payload: CaseStoreState = {
// 			cases: memoryState.cases,
// 			sequencesByDay: memoryState.sequencesByDay,
// 		}
// 		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
// 	} catch {
// 		// ignore quota errors
// 	}
// }

// export function getCases(): CaseItem[] {
// 	if (typeof window !== 'undefined' && memoryState.cases.length === 0) {
// 		loadFromStorage()
// 	}
// 	return [...memoryState.cases]
// }

// export function addCase(input: { title: string; description?: string; startDate: string }): CaseItem {
// 	const today = new Date(input.startDate)
// 	const ymd = toISODateString(today).replaceAll('-', '')
// 	const sequence = (memoryState.sequencesByDay[ymd] ?? 0) + 1
// 	memoryState.sequencesByDay[ymd] = sequence
// 	const serial = generateCaseSerialNumber(today, sequence)

// 	const item: CaseItem = {
// 		id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
// 		title: input.title,
// 		description: input.description,
// 		serialNumber: serial,
// 		startDate: input.startDate,
// 		status: 'Ongoing',
// 	}
// 	memoryState.cases.unshift(item)
// 	saveToStorage()
// 	return item
// }

// export function markCaseCompleted(id: string): CaseItem | undefined {
// 	const idx = memoryState.cases.findIndex(c => c.id === id)
// 	if (idx === -1) return undefined
// 	const now = toISODateString(new Date())
// 	const updated: CaseItem = { ...memoryState.cases[idx], status: 'Completed', endDate: now }
// 	memoryState.cases[idx] = updated
// 	saveToStorage()
// 	return updated
// }

// export function upsertMany(cases: CaseItem[]): void {
// 	memoryState.cases = cases
// 	saveToStorage()
// }


import { CaseItem, CaseStatus, generateCaseSerialNumber, toISODateString } from './cases'

const STORAGE_KEY = 'probeai_cases_store_v1'

interface CaseStoreState {
    cases: CaseItem[]
    // Tracks per-day sequence count used for serial generation
    sequencesByDay: Record<string, number>
}

// In-memory object to act as a cache for the database
const memoryState: CaseStoreState = {
    cases: [],
    sequencesByDay: {},
}

// Loads the state from browser's localStorage into memory
function loadFromStorage(): void {
    if (typeof window === 'undefined') return
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return
        const parsed = JSON.parse(raw) as CaseStoreState
        memoryState.cases = parsed.cases ?? []
        memoryState.sequencesByDay = parsed.sequencesByDay ?? {}
    } catch {
        // ignore corrupted storage
    }
}

// Saves the current memory state to browser's localStorage
function saveToStorage(): void {
    if (typeof window === 'undefined') return
    try {
        const payload: CaseStoreState = {
            cases: memoryState.cases,
            sequencesByDay: memoryState.sequencesByDay,
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
        // ignore quota errors
    }
}

// Returns all cases, loading from storage first if memory is empty
export function getCases(): CaseItem[] {
    if (typeof window !== 'undefined' && memoryState.cases.length === 0) {
        loadFromStorage()
    }
    return [...memoryState.cases]
}

// ---- NEW FUNCTION ADDED ----
// Finds a single case by its ID
export function getCaseById(id: string): CaseItem | undefined {
    // Ensure cases are loaded before searching
    if (memoryState.cases.length === 0) {
        loadFromStorage()
    }
    return memoryState.cases.find(c => c.id === id)
}

// ---- UPDATED FUNCTION ----
// Adds a new case, now accepting status and endDate
export function addCase(input: {
    title: string;
    description?: string;
    startDate: string;
    status: 'Ongoing' | 'Completed';
    endDate?: string;
}): CaseItem {
    const today = new Date(input.startDate)
    const ymd = toISODateString(today).replaceAll('-', '')
    const sequence = (memoryState.sequencesByDay[ymd] ?? 0) + 1
    memoryState.sequencesByDay[ymd] = sequence
    const serial = generateCaseSerialNumber(today, sequence)

    const item: CaseItem = {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        title: input.title,
        description: input.description,
        serialNumber: serial,
        startDate: input.startDate,
        status: input.status, // Now uses the status from the form
        endDate: input.endDate, // Now uses the endDate from the form
    }
    memoryState.cases.unshift(item)
    saveToStorage()
    return item
}

// Marks an existing case as completed
export function markCaseCompleted(id: string): CaseItem | undefined {
    const idx = memoryState.cases.findIndex(c => c.id === id)
    if (idx === -1) return undefined
    const now = toISODateString(new Date())
    const updated: CaseItem = { ...memoryState.cases[idx], status: 'Completed', endDate: now }
    memoryState.cases[idx] = updated
    saveToStorage()
    return updated
}

// Replaces all cases in storage (useful for seeding/resetting)
export function upsertMany(cases: CaseItem[]): void {
    memoryState.cases = cases
    saveToStorage()
}