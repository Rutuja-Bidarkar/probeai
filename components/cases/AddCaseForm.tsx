"use client"

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface AddCaseFormProps {
    onSubmit: (data: {
        title: string
        description?: string
        startDate: string
        status: 'Ongoing' | 'Completed'
        endDate?: string
    }) => void
}

export default function AddCaseForm({ onSubmit }: AddCaseFormProps) {
    const [title, setTitle] = React.useState('')
    const [description, setDescription] = React.useState('')
    const [startDate, setStartDate] = React.useState('')
    const [status, setStatus] = React.useState<'Ongoing' | 'Completed'>('Ongoing')
    const [endDate, setEndDate] = React.useState('')

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!title || !startDate) return

        onSubmit({
            title,
            description,
            startDate,
            status,
            endDate: status === 'Completed' ? endDate : undefined,
        })

        // Reset form fields
        setTitle('')
        setDescription('')
        setStartDate('')
        setStatus('Ongoing')
        setEndDate('')
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Enter case title" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Optional description" value={description} onChange={e => setDescription(e.target.value)} />
            </div>

            <div className="space-y-2">
                <Label>Status</Label>
                {/* THIS LINE IS FIXED - onValue-change is now onValueChange */}
                <RadioGroup defaultValue="Ongoing" value={status} onValueChange={(value: 'Ongoing' | 'Completed') => setStatus(value)} className="flex items-center space-x-4 pt-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Ongoing" id="ongoing" />
                        <Label htmlFor="ongoing" className="font-normal">Ongoing</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Completed" id="completed" />
                        <Label htmlFor="completed" className="font-normal">Completed</Label>
                    </div>
                </RadioGroup>
            </div>

            <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Input id="start-date" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
            </div>

            {/* Conditionally rendered End Date field */}
            {status === 'Completed' && (
                <div className="space-y-2">
                    <Label htmlFor="end-date">End Date</Label>
                    <Input id="end-date" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required={status === 'Completed'} />
                </div>
            )}

            <div>
                <Button type="submit" className="mt-2">Add Case</Button>
            </div>
        </form>
    )
}