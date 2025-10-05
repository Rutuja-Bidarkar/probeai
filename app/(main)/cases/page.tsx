"use client"

import * as React from 'react'
import AddCaseForm from '@/components/cases/AddCaseForm'
import CaseCard from '@/components/cases/CaseCard'
import { Input } from '@/components/ui/input'
import { getCases, addCase, markCaseCompleted } from '@/lib/db'
import { CaseItem } from '@/lib/cases'

export default function CasesPage() {
    const [cases, setCases] = React.useState<CaseItem[]>([])
    const [query, setQuery] = React.useState('')

    React.useEffect(() => {
        setCases(getCases())
    }, [])

    // Updated the 'handleAdd' function to accept status and an optional endDate
    function handleAdd(data: { 
        title: string; 
        description?: string; 
        startDate: string;
        status: 'Ongoing' | 'Completed';
        endDate?: string; 
    }) {
        const created = addCase(data)
        setCases(prev => [created, ...prev])
    }

    function handleComplete(id: string) {
        const updated = markCaseCompleted(id)
        if (!updated) return
        setCases(prev => prev.map(c => (c.id === id ? updated : c)))
    }

    const filtered = React.useMemo(() => {
        const q = query.trim().toLowerCase()
        const list = q
            ? cases.filter(c => c.title.toLowerCase().includes(q) || c.serialNumber.toLowerCase().includes(q))
            : cases
        return list
    }, [cases, query])

    const ongoing = filtered.filter(c => c.status === 'Ongoing')
    const completed = filtered.filter(c => c.status === 'Completed')

    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-6 space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight">Cases</h1>
                    <p className="text-sm text-muted-foreground">Manage ongoing and completed investigations</p>
                </div>
                <div className="w-full md:w-80">
                    <Input placeholder="Search by title or serial..." value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
            </div>

            <div className="grid gap-4 rounded-xl border p-4">
                <h2 className="text-lg font-medium">Add New Case</h2>
                <AddCaseForm onSubmit={handleAdd} />
            </div>

            <div className="space-y-3">
                <h2 className="text-lg font-medium">Ongoing Cases</h2>
                {ongoing.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No ongoing cases</p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {ongoing.map(item => (
                            <CaseCard key={item.id} item={item} onComplete={handleComplete} />
                        ))}
                    </div>
                )}
            </div>

            <div className="space-y-3">
                <h2 className="text-lg font-medium">Completed Cases</h2>
                {completed.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No completed cases</p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {completed.map(item => (
                            <CaseCard key={item.id} item={item} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}