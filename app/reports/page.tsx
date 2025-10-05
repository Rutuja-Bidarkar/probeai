"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Shield,
  Bell,
  ArrowLeft,
  FileText,
  GripVertical,
  Trash2,
  Download,
  Eye,
  Save,
  Calendar,
  Hash,
  MessageSquare,
  Phone,
  ImageIcon,
  BarChart3,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

interface ReportSection {
  id: string
  type: string
  title: string
  content?: string
  included: boolean
}

export default function ReportsPage() {
  const [reportTitle, setReportTitle] = useState("Investigation Report - Case #2024-0891")
  const [caseNumber, setCaseNumber] = useState("2024-0891")
  const [investigator, setInvestigator] = useState("Det. John Doe")

  const [sections, setSections] = useState<ReportSection[]>([
    { id: "1", type: "executive", title: "Executive Summary", included: true },
    { id: "2", type: "case", title: "Case Information", included: true },
    { id: "3", type: "evidence", title: "Evidence Overview", included: true },
    { id: "4", type: "communications", title: "Communications Analysis", included: true },
    { id: "5", type: "timeline", title: "Timeline of Events", included: true },
    { id: "6", type: "network", title: "Network Analysis", included: true },
    { id: "7", type: "findings", title: "Key Findings", included: true },
    { id: "8", type: "recommendations", title: "Recommendations", included: true },
  ])

  const availableComponents = [
    { type: "text", icon: FileText, label: "Text Section" },
    { type: "evidence", icon: MessageSquare, label: "Evidence Items" },
    { type: "chart", icon: BarChart3, label: "Data Visualization" },
    { type: "timeline", icon: Calendar, label: "Timeline" },
    { type: "images", icon: ImageIcon, label: "Image Gallery" },
    { type: "calls", icon: Phone, label: "Call Records" },
  ]

  const toggleSection = (id: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, included: !s.included } : s)))
  }

  const moveSection = (id: string, direction: "up" | "down") => {
    const index = sections.findIndex((s) => s.id === id)
    if ((direction === "up" && index === 0) || (direction === "down" && index === sections.length - 1)) return

    const newSections = [...sections]
    const targetIndex = direction === "up" ? index - 1 : index + 1
    ;[newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]]
    setSections(newSections)
  }

  const addSection = (type: string) => {
    const newSection: ReportSection = {
      id: Date.now().toString(),
      type,
      title: `New ${type} Section`,
      included: true,
    }
    setSections([...sections, newSection])
  }

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id))
  }

  const generatePDF = () => {
    // Simulate PDF generation
    alert("Generating PDF report... This would trigger the PDF export in a real implementation.")
  }

  const getSectionIcon = (type: string) => {
    switch (type) {
      case "executive":
        return FileText
      case "case":
        return Hash
      case "evidence":
        return MessageSquare
      case "communications":
        return Phone
      case "timeline":
        return Calendar
      case "network":
        return BarChart3
      case "findings":
        return AlertTriangle
      default:
        return FileText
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
                <h1 className="text-xl font-bold">Report Generator</h1>
                <p className="text-sm text-muted-foreground">Create comprehensive investigation reports</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={generatePDF}>
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={generatePDF}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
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
            {/* Report Settings */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Report Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="case-number">Case Number</Label>
                  <Input
                    id="case-number"
                    value={caseNumber}
                    onChange={(e) => setCaseNumber(e.target.value)}
                    placeholder="2024-0891"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="investigator">Lead Investigator</Label>
                  <Input
                    id="investigator"
                    value={investigator}
                    onChange={(e) => setInvestigator(e.target.value)}
                    placeholder="Det. John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Report Date</Label>
                  <Input id="date" type="date" defaultValue="2024-03-15" />
                </div>
              </CardContent>
            </Card>

            {/* Add Components */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Add Components</CardTitle>
                <CardDescription>Drag sections to report</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {availableComponents.map((component) => {
                    const Icon = component.icon
                    return (
                      <Button
                        key={component.type}
                        variant="outline"
                        className="w-full justify-start bg-transparent"
                        onClick={() => addSection(component.type)}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {component.label}
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Report Statistics */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base">Report Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Sections</span>
                  <Badge variant="outline">{sections.length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Included</span>
                  <Badge variant="outline">{sections.filter((s) => s.included).length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Evidence Items</span>
                  <Badge variant="outline">47</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pages (est.)</span>
                  <Badge variant="outline">12-15</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Report Header */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Report Header</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="report-title">Report Title</Label>
                  <Input
                    id="report-title"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    className="text-lg font-semibold"
                  />
                </div>
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Case Number</p>
                      <p className="font-semibold">{caseNumber}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Lead Investigator</p>
                      <p className="font-semibold">{investigator}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Report Date</p>
                      <p className="font-semibold">March 15, 2024</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Classification</p>
                      <Badge variant="destructive" className="text-xs">
                        Confidential
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Report Sections */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Report Sections</CardTitle>
                <CardDescription>Drag to reorder, toggle to include/exclude</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-3">
                    {sections.map((section, index) => {
                      const Icon = getSectionIcon(section.type)
                      return (
                        <div
                          key={section.id}
                          className={`p-4 rounded-lg border transition-colors ${
                            section.included
                              ? "border-border/50 bg-muted/30"
                              : "border-border/30 bg-muted/10 opacity-50"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex flex-col gap-1 pt-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 cursor-move"
                                onClick={() => moveSection(section.id, "up")}
                                disabled={index === 0}
                              >
                                <GripVertical className="w-4 h-4" />
                              </Button>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                                    <Icon className="w-4 h-4 text-primary" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-sm">{section.title}</p>
                                    <p className="text-xs text-muted-foreground">Section {index + 1}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Checkbox
                                    checked={section.included}
                                    onCheckedChange={() => toggleSection(section.id)}
                                  />
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => removeSection(section.id)}
                                  >
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                              </div>
                              {section.included && (
                                <Textarea
                                  placeholder={`Enter content for ${section.title}...`}
                                  rows={3}
                                  className="text-sm"
                                  defaultValue={
                                    section.type === "executive"
                                      ? "This investigation examined digital evidence from Case #2024-0891. Analysis revealed significant communications with foreign contacts and cryptocurrency transactions."
                                      : section.type === "findings"
                                        ? "1. Multiple communications with UK-based contacts\n2. Cryptocurrency wallet transactions detected\n3. Suspicious timing patterns in communications"
                                        : ""
                                  }
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <Button variant="outline">
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={generatePDF}>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview Report
                </Button>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={generatePDF}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
