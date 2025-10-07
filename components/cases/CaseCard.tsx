// "use client"

// import * as React from 'react'
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
// import { CaseItem } from '@/lib/cases'

// interface CaseCardProps {
// 	item: CaseItem
// 	onComplete?: (id: string) => void
// }

// export function CaseCard({ item, onComplete }: CaseCardProps) {
// 	return (
// 		<Card className="w-full">
// 			<CardHeader>
// 				<CardTitle className="text-base">{item.title}</CardTitle>
// 				<CardDescription>Serial: {item.serialNumber}</CardDescription>
// 			</CardHeader>
// 			<CardContent className="grid gap-2 text-sm">
// 				<div className="flex items-center justify-between">
// 					<span className="text-muted-foreground">Status</span>
// 					<span className={item.status === 'Completed' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}>{item.status}</span>
// 				</div>
// 				<div className="flex items-center justify-between">
// 					<span className="text-muted-foreground">Start Date</span>
// 					<span>{item.startDate}</span>
// 				</div>
// 				{item.endDate ? (
// 					<div className="flex items-center justify-between">
// 						<span className="text-muted-foreground">End Date</span>
// 						<span>{item.endDate}</span>
// 					</div>
// 				) : null}
// 			</CardContent>
// 			<CardFooter className="flex items-center justify-end gap-2">
// 				{item.status !== 'Completed' && (
// 					<Button size="sm" variant="outline" onClick={() => onComplete?.(item.id)}>
// 						Mark as Completed
// 					</Button>
// 				)}
// 			</CardFooter>
// 		</Card>
// 	)
// }

// export default CaseCard


"use client"

import * as React from 'react'
import Link from 'next/link' // Import Link
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CaseItem } from '@/lib/cases'

interface CaseCardProps {
    item: CaseItem
    onComplete?: (id: string) => void
}

export function CaseCard({ item, onComplete }: CaseCardProps) {
    return (
      // Wrap the Card with a Link component
      <Link href={`/cases/${item.id}`} className="block hover:bg-muted/50 rounded-lg">
        <Card className="w-full h-full flex flex-col">
            <CardHeader>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription>Serial: {item.serialNumber}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm flex-1">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <span className={item.status === 'Completed' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}>{item.status}</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Start Date</span>
                    <span>{item.startDate}</span>
                </div>
                {item.endDate ? (
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">End Date</span>
                        <span>{item.endDate}</span>
                    </div>
                ) : null}
            </CardContent>
            <CardFooter className="flex items-center justify-end gap-2">
                {item.status !== 'Completed' && onComplete && (
                    <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={(e) => {
                            e.preventDefault(); // Prevent navigation when clicking the button
                            onComplete(item.id);
                        }}
                    >
                        Mark as Completed
                    </Button>
                )}
            </CardFooter>
        </Card>
      </Link>
    )
}

export default CaseCard