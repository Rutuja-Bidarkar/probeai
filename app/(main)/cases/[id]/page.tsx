"use client"

import * as React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { getCaseById } from '@/lib/db'
import { CaseItem } from '@/lib/cases'
import {
  Calendar,
  CheckCircle2,
  FileText,
  Users,
  AlertTriangle,
  Link as LinkIcon,
  MessageSquare, // Icons added
  Phone,          // Icons added
  ImageIcon,      // Icons added
} from 'lucide-react'

// This component receives the case ID from the URL
export default function CaseDetailPage({ params }: { params: { id: string } }) {
    const [caseItem, setCaseItem] = React.useState<CaseItem | null>(null)
    const [progress] = React.useState(75) // Mocked progress for this example

    React.useEffect(() => {
        // In a real app, you'd fetch this from your database
        const item = getCaseById(params.id)
        setCaseItem(item)
    }, [params.id])

    if (!caseItem) {
        return <div className="p-6">Loading case details...</div>
    }

    return (
        <div className="container mx-auto max-w-5xl p-4 md:p-6 space-y-6">
            {/* Case Header */}
            <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{caseItem.serialNumber}</p>
                <h1 className="text-3xl font-bold tracking-tight">{caseItem.title}</h1>
                <p className="text-muted-foreground">{caseItem.description}</p>
            </div>

            {/* Case Progress */}
            <Card>
                <CardHeader>
                    <CardTitle>Case Progress</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4">
                        <span className="text-2xl font-bold text-green-500">{progress}%</span>
                        <div className="flex-1">
                            <Progress value={progress} className="h-3 [&>*]:bg-green-500" />
                            <p className="text-xs text-muted-foreground mt-1">{100 - progress}% remaining to be completed.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Left Column: Key Details */}
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Key Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                                <Badge variant={caseItem.status === 'Completed' ? 'default' : 'secondary'}>{caseItem.status}</Badge>
                            </div>
                             <div className="flex items-start gap-3">
                                <Calendar className="w-4 h-4 mt-0.5 text-muted-foreground"/>
                                <div>
                                    <p className="font-medium">Date Range</p>
                                    <p className="text-muted-foreground">{caseItem.startDate} to {caseItem.endDate || 'Present'}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Users className="w-4 h-4 mt-0.5 text-muted-foreground"/>
                                <div>
                                    <p className="font-medium">Assigned Officers</p>
                                    <p className="text-muted-foreground">Det. John Doe, Det. Jane Smith</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Evidence & Findings */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Evidence Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
                           <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                               <MessageSquare className="w-5 h-5 text-primary"/>
                               <div>
                                   <p className="font-semibold">4,120</p>
                                   <p className="text-muted-foreground">Chat Messages</p>
                               </div>
                           </div>
                           <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                               <Phone className="w-5 h-5 text-primary"/>
                               <div>
                                   <p className="font-semibold">322</p>
                                   <p className="text-muted-foreground">Call Logs</p>
                               </div>
                           </div>
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                               <ImageIcon className="w-5 h-5 text-primary"/>
                               <div>
                                   <p className="font-semibold">891</p>
                                   <p className="text-muted-foreground">Images & Videos</p>
                               </div>
                           </div>
                           <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                               <LinkIcon className="w-5 h-5 text-primary"/>
                               <div>
                                   <p className="font-semibold">12</p>
                                   <p className="text-muted-foreground">Linked Entities</p>
                               </div>
                           </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Key Findings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                           <div className="flex items-start gap-3">
                               <AlertTriangle className="w-4 h-4 mt-0.5 text-destructive"/>
                               <p className="text-sm">Multiple high-risk communications with foreign numbers detected.</p>
                           </div>
                           <div className="flex items-start gap-3">
                               <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500"/>
                               <p className="text-sm">Recovered 47 deleted images of interest.</p>
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}