"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import {
  Shield,
  Bell,
  ArrowLeft,
  MessageSquare,
  Phone,
  User,
  MapPin,
  Calendar,
  Clock,
  Flag,
  Download,
  Share2,
  FileText,
  LinkIcon,
  AlertTriangle,
  CheckCircle2,
  Smartphone,
} from "lucide-react"
import Link from "next/link"

export default function AnalysisPage() {
  const [isFlagged, setIsFlagged] = useState(false)
  const [notes, setNotes] = useState("")

  const evidenceItem = {
    id: "EVD-2024-0891-001",
    type: "chat",
    app: "WhatsApp",
    contact: {
      name: "Unknown Contact",
      number: "+44 7700 900123",
      avatar: null,
    },
    message: "Meet at the usual spot tomorrow at 8pm. Bring the package.",
    timestamp: "2024-03-15 19:42:33",
    device: "iPhone 14 Pro",
    caseNumber: "2024-0891",
    metadata: {
      messageId: "3EB0C8F4E1B7",
      threadId: "THREAD_892",
      encrypted: true,
      deleted: false,
      edited: false,
    },
  }

  const relatedItems = [
    {
      id: 1,
      type: "call",
      description: "Outgoing call to +44 7700 900123",
      timestamp: "2024-03-15 20:15:00",
      duration: "4m 32s",
    },
    {
      id: 2,
      type: "location",
      description: "Device location: 51.5074° N, 0.1278° W",
      timestamp: "2024-03-15 19:40:12",
      location: "London, UK",
    },
    {
      id: 3,
      type: "message",
      description: "Previous message in thread",
      timestamp: "2024-03-14 22:15:33",
      preview: "Got it. Will be ready.",
    },
  ]

  const aiInsights = [
    {
      type: "warning",
      title: "Suspicious Pattern Detected",
      description: "This message contains keywords commonly associated with illicit activities.",
      confidence: 87,
    },
    {
      type: "info",
      title: "Foreign Number",
      description: "Contact number is registered in the United Kingdom.",
      confidence: 100,
    },
    {
      type: "warning",
      title: "Time Pattern",
      description: "Communication occurred outside typical business hours.",
      confidence: 72,
    },
  ]

  const timeline = [
    {
      time: "19:40:12",
      event: "Device location recorded",
      details: "London, UK (51.5074° N, 0.1278° W)",
    },
    {
      time: "19:42:33",
      event: "Message sent",
      details: "WhatsApp message to +44 7700 900123",
    },
    {
      time: "19:45:18",
      event: "Message read",
      details: "Recipient opened the message",
    },
    {
      time: "20:15:00",
      event: "Phone call initiated",
      details: "Outgoing call to same number (4m 32s)",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/search">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Evidence Analysis</h1>
                <p className="text-sm text-muted-foreground">Detailed forensic examination</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">JD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Evidence Card */}
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Evidence Item
                    </CardTitle>
                    <CardDescription>ID: {evidenceItem.id}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={isFlagged ? "destructive" : "outline"}
                      size="sm"
                      onClick={() => setIsFlagged(!isFlagged)}
                    >
                      <Flag className="w-4 h-4 mr-2" />
                      {isFlagged ? "Flagged" : "Flag"}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Message Content */}
                <div className="p-6 rounded-lg bg-muted/30 border border-border/50">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{evidenceItem.contact.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {evidenceItem.app}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{evidenceItem.contact.number}</p>
                    </div>
                  </div>
                  <p className="text-base leading-relaxed mb-4">{evidenceItem.message}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {evidenceItem.timestamp}
                    </span>
                    <span className="flex items-center gap-1">
                      <Smartphone className="w-4 h-4" />
                      {evidenceItem.device}
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div>
                  <h3 className="font-semibold mb-3">Technical Metadata</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Message ID</p>
                      <p className="text-sm font-mono">{evidenceItem.metadata.messageId}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Thread ID</p>
                      <p className="text-sm font-mono">{evidenceItem.metadata.threadId}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Encryption</p>
                      <p className="text-sm flex items-center gap-1">
                        {evidenceItem.metadata.encrypted ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-chart-4" />
                            Encrypted
                          </>
                        ) : (
                          "Not encrypted"
                        )}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">Status</p>
                      <p className="text-sm">
                        {evidenceItem.metadata.deleted ? "Deleted" : "Active"}
                        {evidenceItem.metadata.edited && " (Edited)"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h3 className="font-semibold mb-3">Event Timeline</h3>
                  <div className="space-y-3">
                    {timeline.map((event, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <Clock className="w-4 h-4 text-primary" />
                          </div>
                          {index < timeline.length - 1 && (
                            <div className="absolute left-1/2 top-8 w-px h-8 bg-border/50 -translate-x-1/2" />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {event.time}
                            </Badge>
                            <p className="font-medium text-sm">{event.event}</p>
                          </div>
                          <p className="text-sm text-muted-foreground">{event.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Investigator Notes */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Investigator Notes
                </CardTitle>
                <CardDescription>Add observations and analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Enter your notes about this evidence..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={6}
                  className="mb-3"
                />
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Notes</Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Insights */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-primary" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {aiInsights.map((insight, index) => (
                    <div key={index} className="p-3 rounded-lg bg-muted/30 border border-border/50">
                      <div className="flex items-start gap-2 mb-2">
                        {insight.type === "warning" ? (
                          <AlertTriangle className="w-4 h-4 text-primary mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-chart-2 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm mb-1">{insight.title}</p>
                          <p className="text-xs text-muted-foreground mb-2 text-balance">{insight.description}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${insight.confidence}%` }} />
                            </div>
                            <span className="text-xs text-muted-foreground">{insight.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Evidence */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Related Evidence
                </CardTitle>
                <CardDescription>{relatedItems.length} connected items</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {relatedItems.map((item) => (
                      <button
                        key={item.id}
                        className="w-full text-left p-3 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-start gap-2">
                          {item.type === "call" && <Phone className="w-4 h-4 text-muted-foreground mt-0.5" />}
                          {item.type === "location" && <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />}
                          {item.type === "message" && (
                            <MessageSquare className="w-4 h-4 text-muted-foreground mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium mb-1 text-balance">{item.description}</p>
                            {item.preview && (
                              <p className="text-xs text-muted-foreground mb-1 text-balance">{item.preview}</p>
                            )}
                            <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Case Info */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Case Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Case Number</p>
                  <p className="text-sm font-semibold">{evidenceItem.caseNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Evidence Type</p>
                  <Badge variant="outline" className="text-xs">
                    Digital Communication
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Chain of Custody</p>
                  <p className="text-sm">Verified</p>
                </div>
                <Link href="/link-analysis">
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    <LinkIcon className="w-4 h-4 mr-2" />
                    View Link Analysis
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
