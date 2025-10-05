"use client"

import * as React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toISODateString } from '@/lib/cases'

interface AddCaseFormProps {
	onSubmit: (data: { title: string; description?: string; startDate: string }) => void
}

export function AddCaseForm({ onSubmit }: AddCaseFormProps) {
	const [title, setTitle] = React.useState('')
	const [description, setDescription] = React.useState('')
	const [startDate, setStartDate] = React.useState<string>(() => toISODateString(new Date()))
	const [isSubmitting, setIsSubmitting] = React.useState(false)

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault()
		if (!title.trim()) return
		setIsSubmitting(true)
		onSubmit({ title: title.trim(), description: description.trim() || undefined, startDate })
		setTitle('')
		setDescription('')
		setStartDate(toISODateString(new Date()))
		setIsSubmitting(false)
	}

	return (
		<form onSubmit={handleSubmit} className="grid gap-3">
			<div className="grid gap-1">
				<label className="text-sm font-medium">Title</label>
				<Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter case title" required />
			</div>
			<div className="grid gap-1">
				<label className="text-sm font-medium">Description</label>
				<Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description" />
			</div>
			<div className="grid gap-1">
				<label className="text-sm font-medium">Start Date</label>
				<Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
			</div>
			<div className="flex items-center justify-end">
				<Button type="submit" disabled={isSubmitting}>
					Add Case
				</Button>
			</div>
		</form>
	)
}

export default AddCaseForm

