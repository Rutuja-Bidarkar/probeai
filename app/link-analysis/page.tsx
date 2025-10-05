"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  Bell,
  ArrowLeft,
  User,
  MapPin,
  MessageSquare,
  Hash,
  Building,
  Maximize2,
  Download,
  Filter,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react"
import Link from "next/link"

export default function LinkAnalysisPage() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState(100)

  const entities = [
    {
      id: "person-1",
      type: "person",
      name: "Unknown Contact",
      phone: "+44 7700 900123",
      connections: 12,
      risk: "high",
    },
    {
      id: "person-2",
      type: "person",
      name: "Alex M.",
      phone: "+1 555-0123",
      connections: 8,
      risk: "medium",
    },
    {
      id: "person-3",
      type: "person",
      name: "John D.",
      phone: "+44 7700 900456",
      connections: 5,
      risk: "low",
    },
    {
      id: "location-1",
      type: "location",
      name: "London, UK",
      coordinates: "51.5074° N, 0.1278° W",
      connections: 15,
      risk: "medium",
    },
    {
      id: "crypto-1",
      type: "crypto",
      name: "Bitcoin Wallet",
      address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
      connections: 3,
      risk: "high",
    },
    {
      id: "org-1",
      type: "organization",
      name: "Suspicious Company Ltd",
      connections: 7,
      risk: "high",
    },
  ]

  const connections = [
    { from: "person-1", to: "person-2", type: "call", count: 15 },
    { from: "person-1", to: "location-1", type: "location", count: 8 },
    { from: "person-2", to: "crypto-1", type: "transaction", count: 3 },
    { from: "person-1", to: "org-1", type: "message", count: 12 },
    { from: "person-3", to: "person-1", type: "message", count: 7 },
    { from: "person-3", to: "location-1", type: "location", count: 4 },
  ]

  const timeline = [
    { date: "2024-03-15", events: 23, type: "high" },
    { date: "2024-03-14", events: 15, type: "medium" },
    { date: "2024-03-13", events: 8, type: "low" },
    { date: "2024-03-12", events: 12, type: "medium" },
    { date: "2024-03-11", events: 5, type: "low" },
  ]

  const getEntityIcon = (type: string) => {
    switch (type) {
      case "person":
        return User
      case "location":
        return MapPin
      case "crypto":
        return Hash
      case "organization":
        return Building
      default:
        return User
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-destructive/10 border-destructive/50 text-destructive"
      case "medium":
        return "bg-primary/10 border-primary/50 text-primary"
      case "low":
        return "bg-chart-2/10 border-chart-2/50 text-chart-2"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Link Analysis</h1>
                <p className="text-sm text-muted-foreground">Entity relationship visualization</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Controls */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Visualization Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Zoom</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                    >
                      <ZoomOut className="w-4 h-4" />
                    </Button>
                    <span className="text-sm font-mono w-12 text-center">{zoomLevel}%</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" onClick={() => setZoomLevel(100)}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset View
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter Entities
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Maximize2 className="w-4 h-4 mr-2" />
                  Fullscreen
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Export Graph
                </Button>
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Entity Types</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-chart-2/20 border border-chart-2/50 flex items-center justify-center">
                        <User className="w-4 h-4 text-chart-2" />
                      </div>
                      <span className="text-sm">Person</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm">Location</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-chart-4/20 border border-chart-4/50 flex items-center justify-center">
                        <Hash className="w-4 h-4 text-chart-4" />
                      </div>
                      <span className="text-sm">Crypto</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-chart-3/20 border border-chart-3/50 flex items-center justify-center">
                        <Building className="w-4 h-4 text-chart-3" />
                      </div>
                      <span className="text-sm">Organization</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-border/50">
                  <p className="text-xs font-semibold text-muted-foreground">Risk Levels</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                      <span className="text-sm">High Risk</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-sm">Medium Risk</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-chart-2" />
                      <span className="text-sm">Low Risk</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Timeline */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Activity Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {timeline.map((day, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-20">{day.date}</span>
                      <div className="flex-1 h-6 bg-muted/30 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            day.type === "high" ? "bg-destructive" : day.type === "medium" ? "bg-primary" : "bg-chart-2"
                          }`}
                          style={{ width: `${(day.events / 25) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold w-8">{day.events}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Network Graph */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Network Visualization</CardTitle>
                <CardDescription>Interactive entity relationship graph</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative h-[600px] bg-muted/20 rounded-lg border border-border/50 overflow-hidden">
                  {/* SVG Network Graph Visualization */}
                  <svg className="w-full h-full" style={{ transform: `scale(${zoomLevel / 100})` }}>
                    {/* Connections */}
                    <g>
                      <line x1="200" y1="300" x2="400" y2="200" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                      <line x1="200" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                      <line x1="400" y1="200" x2="700" y2="150" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                      <line x1="200" y1="300" x2="300" y2="450" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                      <line x1="300" y1="450" x2="200" y2="300" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                      <line x1="300" y1="450" x2="600" y2="300" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                    </g>

                    {/* Nodes */}
                    <g>
                      {/* Central Node - Unknown Contact (High Risk) */}
                      <circle cx="200" cy="300" r="40" fill="oklch(0.18 0.015 240)" stroke="#ef4444" strokeWidth="3" />
                      <text x="200" y="305" textAnchor="middle" fill="currentColor" fontSize="12">
                        Unknown
                      </text>

                      {/* Alex M. (Medium Risk) */}
                      <circle cx="400" cy="200" r="35" fill="oklch(0.18 0.015 240)" stroke="#d69e2e" strokeWidth="3" />
                      <text x="400" y="205" textAnchor="middle" fill="currentColor" fontSize="12">
                        Alex M.
                      </text>

                      {/* Location (Medium Risk) */}
                      <circle cx="600" cy="300" r="35" fill="oklch(0.18 0.015 240)" stroke="#d69e2e" strokeWidth="3" />
                      <text x="600" y="305" textAnchor="middle" fill="currentColor" fontSize="12">
                        London
                      </text>

                      {/* Crypto Wallet (High Risk) */}
                      <circle cx="700" cy="150" r="30" fill="oklch(0.18 0.015 240)" stroke="#ef4444" strokeWidth="3" />
                      <text x="700" y="155" textAnchor="middle" fill="currentColor" fontSize="11">
                        Wallet
                      </text>

                      {/* John D. (Low Risk) */}
                      <circle cx="300" cy="450" r="30" fill="oklch(0.18 0.015 240)" stroke="#3b82f6" strokeWidth="3" />
                      <text x="300" y="455" textAnchor="middle" fill="currentColor" fontSize="11">
                        John D.
                      </text>

                      {/* Organization (High Risk) */}
                      <circle cx="100" cy="150" r="30" fill="oklch(0.18 0.015 240)" stroke="#ef4444" strokeWidth="3" />
                      <text x="100" y="155" textAnchor="middle" fill="currentColor" fontSize="10">
                        Org
                      </text>
                    </g>
                  </svg>

                  {/* Overlay Info */}
                  <div className="absolute top-4 left-4 p-3 rounded-lg bg-card/90 backdrop-blur-sm border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Network Statistics</p>
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-lg font-bold">{entities.length}</p>
                        <p className="text-xs text-muted-foreground">Entities</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">{connections.length}</p>
                        <p className="text-xs text-muted-foreground">Links</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Entity Details */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Entity Details</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all" className="w-full">
                  <TabsList>
                    <TabsTrigger value="all">All Entities</TabsTrigger>
                    <TabsTrigger value="high-risk">High Risk</TabsTrigger>
                    <TabsTrigger value="connections">Most Connected</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="mt-4">
                    <ScrollArea className="h-[300px]">
                      <div className="space-y-3">
                        {entities.map((entity) => {
                          const Icon = getEntityIcon(entity.type)
                          return (
                            <button
                              key={entity.id}
                              onClick={() => setSelectedNode(entity.id)}
                              className={`w-full text-left p-4 rounded-lg border transition-colors ${
                                selectedNode === entity.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border/50 bg-muted/30 hover:border-primary/50"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={`p-2 rounded-lg ${
                                    entity.type === "person"
                                      ? "bg-chart-2/20 border border-chart-2/50"
                                      : entity.type === "location"
                                        ? "bg-primary/20 border border-primary/50"
                                        : entity.type === "crypto"
                                          ? "bg-chart-4/20 border border-chart-4/50"
                                          : "bg-chart-3/20 border border-chart-3/50"
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <p className="font-semibold text-sm">{entity.name}</p>
                                    <Badge variant="outline" className={`text-xs ${getRiskColor(entity.risk)}`}>
                                      {entity.risk} risk
                                    </Badge>
                                  </div>
                                  {"phone" in entity && (
                                    <p className="text-xs text-muted-foreground mb-1">{entity.phone}</p>
                                  )}
                                  {"address" in entity && (
                                    <p className="text-xs text-muted-foreground mb-1 font-mono truncate">
                                      {entity.address}
                                    </p>
                                  )}
                                  {"coordinates" in entity && (
                                    <p className="text-xs text-muted-foreground mb-1">{entity.coordinates}</p>
                                  )}
                                  <div className="flex items-center gap-2 mt-2">
                                    <MessageSquare className="w-3 h-3 text-muted-foreground" />
                                    <span className="text-xs text-muted-foreground">
                                      {entity.connections} connections
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="high-risk" className="mt-4">
                    <ScrollArea className="h-[300px]">
                      <div className="space-y-3">
                        {entities
                          .filter((e) => e.risk === "high")
                          .map((entity) => {
                            const Icon = getEntityIcon(entity.type)
                            return (
                              <div
                                key={entity.id}
                                className="p-4 rounded-lg bg-destructive/5 border border-destructive/20"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="p-2 rounded-lg bg-destructive/20 border border-destructive/50">
                                    <Icon className="w-4 h-4 text-destructive" />
                                  </div>
                                  <div className="flex-1">
                                    <p className="font-semibold text-sm mb-1">{entity.name}</p>
                                    {"phone" in entity && (
                                      <p className="text-xs text-muted-foreground">{entity.phone}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="connections" className="mt-4">
                    <ScrollArea className="h-[300px]">
                      <div className="space-y-3">
                        {[...entities]
                          .sort((a, b) => b.connections - a.connections)
                          .slice(0, 5)
                          .map((entity) => {
                            const Icon = getEntityIcon(entity.type)
                            return (
                              <div key={entity.id} className="p-4 rounded-lg bg-muted/30 border border-border/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <Icon className="w-4 h-4 text-muted-foreground" />
                                    <div>
                                      <p className="font-semibold text-sm">{entity.name}</p>
                                      <p className="text-xs text-muted-foreground">{entity.connections} connections</p>
                                    </div>
                                  </div>
                                  <Badge variant="outline" className={`text-xs ${getRiskColor(entity.risk)}`}>
                                    {entity.risk}
                                  </Badge>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
