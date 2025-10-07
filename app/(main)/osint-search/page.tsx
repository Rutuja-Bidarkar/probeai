"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Globe,
  PlusCircle,
  Link as LinkIcon,
  AlertTriangle,
} from "lucide-react"

// Mock data for OSINT search results
const osintResults = [
  {
    id: 1,
    source: "Dark Web Forum",
    source_url: "alpha-bay-reloaded.onion",
    type: "High-Risk Mention",
    timestamp: "2025-09-15 11:20:45",
    content: "Post by 'TheBroker' mentions username OperatorX in relation to a new phishing kit sale. Asking price: 0.5 BTC.",
    risk: "high",
  },
  {
    id: 2,
    source: "Telegram Channel",
    source_url: "t.me/hacker_tools",
    type: "Entity Match",
    timestamp: "2025-09-12 18:05:00",
    content: "User OperatorX joined the channel 'CyberCrime Tools'. No public messages posted yet.",
    risk: "medium",
  },
  {
    id: 3,
    source: "Public Breach Data",
    source_url: "HaveIBeenPwned",
    type: "Credential Leak",
    timestamp: "2025-08-01 00:00:00",
    content: "Email 'operatorx@proton.me' found in 'Global-Data-Services' breach. Exposed data: email, password hash.",
    risk: "high",
  },
  {
    id: 4,
    source: "Social Media",
    source_url: "Twitter/X",
    type: "Possible Alias",
    timestamp: "2025-07-22 14:00:10",
    content: "Account @TheOperatorX mentioned interest in zero-day exploits. Account created May 2025.",
    risk: "low",
  },
]

// Helper component to highlight the search term
const Highlight = ({ text, highlight }: { text: string; highlight: string }) => {
  const regex = new RegExp(`(${highlight})`, 'gi')
  const parts = text.split(regex)
  return (
    <span>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <strong key={i} className="bg-primary/20 text-primary p-0.5 rounded">{part}</strong>
        ) : (
          part
        ),
      )}
    </span>
  )
}

export default function OsintSearchPage() {
  const query = "OperatorX"

  const getRiskColor = (risk: string) => {
    if (risk === 'high') return "destructive"
    if (risk === 'medium') return "secondary"
    return "outline"
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="relative w-full max-w-2xl mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input defaultValue={query} className="pl-9 text-lg" />
        </div>
        <p className="text-muted-foreground text-sm">
          Found {osintResults.length} intelligence results for "<strong className="text-primary">{query}</strong>"
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {osintResults.map((item) => (
          <Card key={item.id} className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    {item.source}
                </CardTitle>
                <Badge variant={getRiskColor(item.risk)}>{item.risk} Risk</Badge>
              </div>
              <CardDescription className="text-xs truncate">{item.source_url}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm font-semibold">{item.type}</p>
                        <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                    </div>
                    <p className="text-sm">
                        <Highlight text={item.content} highlight={query} />
                    </p>
                    <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm">
                            <PlusCircle className="w-4 h-4 mr-2" />
                            Add to Case File
                        </Button>
                         <Button variant="ghost" size="sm">
                            <LinkIcon className="w-4 h-4 mr-2" />
                            Link to Entity
                        </Button>
                    </div>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}