export type CaseStatus = 'Ongoing' | 'Completed'

export interface CaseItem {
	id: string
	title: string
	description?: string
	serialNumber: string
	startDate: string // ISO date string
	endDate?: string // ISO date string when completed
	status: CaseStatus
}

// Generates a serial number in the format: CASE-yyyyMMdd-xxxx
// "sequence" is a 1-based counter for the day, zero-padded to 4 digits
export function generateCaseSerialNumber(date: Date, sequence: number): string {
	const yyyy = date.getFullYear()
	const mm = String(date.getMonth() + 1).padStart(2, '0')
	const dd = String(date.getDate()).padStart(2, '0')
	const ymd = `${yyyy}${mm}${dd}`
	const seq = String(sequence).padStart(4, '0')
	return `CASE-${ymd}-${seq}`
}

// Helper to format to ISO date (yyyy-MM-dd) for inputs and display
export function toISODateString(d: Date): string {
	return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
		.toISOString()
		.slice(0, 10)
}

