// "use client"

// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import {
//   Upload,
//   Search,
//   FileText,
//   FolderOpen,
//   CheckCircle2,
//   Clock,
//   AlertTriangle,
//   TrendingUp,
//   Users,
//   Database,
//   Bell,
//   Shield,
// } from "lucide-react"
// import Link from "next/link"

// export default function DashboardPage() {
//   const stats = [
//     {
//       title: "Active Cases",
//       value: "12",
//       change: "+3 this week",
//       icon: FolderOpen,
//       trend: "up",
//     },
//     {
//       title: "Completed Analyses",
//       value: "847",
//       change: "+24 this month",
//       icon: CheckCircle2,
//       trend: "up",
//     },
//     {
//       title: "Pending Reviews",
//       value: "5",
//       change: "2 urgent",
//       icon: Clock,
//       trend: "neutral",
//     },
//     {
//       title: "Evidence Items",
//       value: "3,421",
//       change: "+156 today",
//       icon: Database,
//       trend: "up",
//     },
//   ]

//   const activities = [
//     {
//       id: 1,
//       type: "upload",
//       title: "UFDR file uploaded",
//       description: "Case #2024-0891 - Device extraction complete",
//       time: "5 minutes ago",
//       status: "success",
//     },
//     {
//       id: 2,
//       type: "analysis",
//       title: "Analysis completed",
//       description: "Found 47 relevant communications in Case #2024-0876",
//       time: "23 minutes ago",
//       status: "success",
//     },
//     {
//       id: 3,
//       type: "alert",
//       title: "Priority finding detected",
//       description: "Cryptocurrency wallet addresses identified",
//       time: "1 hour ago",
//       status: "warning",
//     },
//     {
//       id: 4,
//       type: "report",
//       title: "Report generated",
//       description: "Case #2024-0865 - Final investigation report",
//       time: "2 hours ago",
//       status: "success",
//     },
//     {
//       id: 5,
//       type: "user",
//       title: "Team member added",
//       description: "Det. Martinez joined Case #2024-0891",
//       time: "3 hours ago",
//       status: "info",
//     },
//   ]

//   const alerts = [
//     {
//       id: 1,
//       priority: "high",
//       title: "Foreign number communications",
//       description: "Case #2024-0891: 12 calls to +44 numbers detected",
//       time: "15 min ago",
//     },
//     {
//       id: 2,
//       priority: "high",
//       title: "Encrypted messaging app found",
//       description: "Case #2024-0876: Signal app with active conversations",
//       time: "1 hour ago",
//     },
//     {
//       id: 3,
//       priority: "medium",
//       title: "Deleted images recovered",
//       description: "Case #2024-0865: 23 images restored from device",
//       time: "2 hours ago",
//     },
//   ]

//   const getActivityIcon = (type: string) => {
//     switch (type) {
//       case "upload":
//         return Upload
//       case "analysis":
//         return Search
//       case "alert":
//         return AlertTriangle
//       case "report":
//         return FileText
//       case "user":
//         return Users
//       default:
//         return Clock
//     }
//   }

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "success":
//         return "text-chart-4"
//       case "warning":
//         return "text-primary"
//       case "info":
//         return "text-chart-2"
//       default:
//         return "text-muted-foreground"
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
//         <div className="container mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/20">
//                 <Shield className="w-5 h-5 text-primary" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold">Probe AI</h1>
//                 <p className="text-sm text-muted-foreground">AI-Powered Forensic Analysis</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <Button variant="ghost" size="icon" className="relative">
//                 <Bell className="w-5 h-5" />
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
//               </Button>
//               <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30">
//                 <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
//                   <span className="text-sm font-semibold text-primary">JD</span>
//                 </div>
//                 <div className="text-sm">
//                   <p className="font-medium">Det. John Doe</p>
//                   <p className="text-xs text-muted-foreground">Badge #4521</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-6 py-8 space-y-8">
//         {/* Compact Upload Section */}
//         <Card>
//           <CardHeader>
//             <Link href="/upload" className="flex items-center gap-4 group">
//               <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
//                 <Upload className="w-6 h-6 text-primary" />
//               </div>
//               <div>
//                 <h2 className="text-lg font-semibold">Upload UFDR File</h2>
//                 <p className="text-sm text-muted-foreground">Click here to start a new investigation.</p>
//               </div>
//             </Link>
//           </CardHeader>
//         </Card>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {stats.map((stat) => {
//             const Icon = stat.icon
//             return (
//               <Card key={stat.title} className="border-border/50">
//                 <CardContent className="p-6">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
//                       <Icon className="w-5 h-5 text-primary" />
//                     </div>
//                     {stat.trend === "up" && <TrendingUp className="w-4 h-4 text-chart-4" />}
//                   </div>
//                   <div>
//                     <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
//                     <p className="text-3xl font-bold mb-1">{stat.value}</p>
//                     <p className="text-xs text-muted-foreground">{stat.change}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             )
//           })}
//         </div>

//         {/* Alerts and Activity Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Priority Alerts */}
//           <div className="lg:col-span-1">
//             <Card className="border-border/50 h-full">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <AlertTriangle className="w-5 h-5 text-primary" />
//                   Priority Alerts
//                 </CardTitle>
//                 <CardDescription>Requires immediate attention</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ScrollArea className="h-[350px]">
//                   <div className="space-y-4">
//                     {alerts.map((alert) => (
//                       <div key={alert.id} className="p-3 rounded-lg bg-muted/30 border border-border/50">
//                         <div className="flex items-start gap-3">
//                           <div
//                             className={`w-2 h-2 rounded-full mt-2 ${
//                               alert.priority === "high" ? "bg-primary" : "bg-chart-2"
//                             }`}
//                           />
//                           <div className="flex-1 min-w-0">
//                             <p className="font-medium text-sm mb-1 text-balance">{alert.title}</p>
//                             <p className="text-xs text-muted-foreground mb-2 text-balance">{alert.description}</p>
//                             <p className="text-xs text-muted-foreground">{alert.time}</p>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </ScrollArea>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Activity Timeline */}
//           <div className="lg:col-span-2">
//             <Card className="border-border/50 h-full">
//               <CardHeader>
//                 <CardTitle>Recent Activity</CardTitle>
//                 <CardDescription>System events and case updates</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ScrollArea className="h-[350px]">
//                   <div className="space-y-4">
//                     {activities.map((activity, index) => {
//                       const Icon = getActivityIcon(activity.type)
//                       return (
//                         <div key={activity.id} className="flex items-start gap-4">
//                           <div className="relative">
//                             <div
//                               className={`p-2 rounded-lg bg-muted/30 border border-border/50 ${getStatusColor(
//                                 activity.status,
//                               )}`}
//                             >
//                               <Icon className="w-4 h-4" />
//                             </div>
//                             {index < activities.length - 1 && (
//                               <div className="absolute left-1/2 top-10 w-px h-full bg-border/50 -translate-x-1/2" />
//                             )}
//                           </div>
//                           <div className="flex-1 min-w-0 pb-4">
//                             <div className="flex items-start justify-between gap-4">
//                               <div className="flex-1 min-w-0">
//                                 <p className="font-medium text-sm mb-1">{activity.title}</p>
//                                 <p className="text-sm text-muted-foreground text-balance">{activity.description}</p>
//                               </div>
//                               <Badge variant="outline" className="text-xs whitespace-nowrap">
//                                 {activity.time}
//                               </Badge>
//                             </div>
//                           </div>
//                         </div>
//                       )
//                     })}
//                   </div>
//                 </ScrollArea>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </main>
//     </div>
//   )
// }
"use client"

import { useState } from "react"
import Link from "next/link" // <-- Link imported
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileUploader } from "@/components/dashboard/file-uploader"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Bell,
  MessageSquare,
  Phone,
  Camera,
  MapPin,
  PieChart,
  Search,
  User,
  GripVertical,
  FileText,
  PlusCircle,
  PenSquare,
  FileLock2,
  Download,
  Sparkles,
  Mic,
  Share2, // <-- New Icon
} from "lucide-react"
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

export default function DashboardPage() {
  // State to simulate showing AI query results
  const [showAiResults, setShowAiResults] = useState(false)

  // topContacts data has been removed

  const chartData = [
    { name: "Chats", value: 45, color: "var(--color-chart-1)" },
    { name: "Images", value: 30, color: "var(--color-chart-2)" },
    { name: "Calls", value: 15, color: "var(--color-chart-3)" },
    { name: "Other", value: 10, color: "var(--color-chart-5)" },
  ]

  const reportSections = [
    { id: 1, title: "Executive Summary" },
    { id: 2, title: "Evidence Overview" },
    { id: 3, title: "Communications Analysis" },
    { id: 4, title: "Timeline of Events" },
    { id: 5, title: "Key Findings" },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Header Bar */}
      <header className="flex h-16 items-center border-b border-border/50 bg-card/50 px-6 shrink-0 backdrop-blur-sm">
        <div className="flex-1">
          <h1 className="text-lg font-semibold">Case #2024-0891</h1>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Ask a question about this case..."
              className="pl-9 bg-background/50 border-border/80"
            />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="font-semibold text-primary">JD</span>
            </div>
            <span className="text-sm font-medium">Det. John Doe</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 space-y-6">
        <FileUploader />

        {/* Existing Dashboard Widgets Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            
            {/* Report Builder Card */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Report Builder</CardTitle>
                <CardDescription>Assemble, preview, and export your court-ready investigation report.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="build">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="build">1. Build</TabsTrigger>
                    <TabsTrigger value="preview">2. Preview</TabsTrigger>
                    <TabsTrigger value="export">3. Export</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="build" className="mt-4">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Report Template</Label>
                          <Select defaultValue="standard">
                            <SelectTrigger>
                              <SelectValue placeholder="Select a template" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="standard">Standard Investigation</SelectItem>
                              <SelectItem value="comms">Communications-Focused</SelectItem>
                              <SelectItem value="financial">Financial Crimes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                           <Label>Automated Summary</Label>
                           <Button variant="outline" className="w-full justify-start">
                             <FileText className="w-4 h-4 mr-2" />
                             Generate AI Summary
                           </Button>
                        </div>
                      </div>

                      <div>
                        <Label className="mb-2 block">Report Sections (Drag to reorder)</Label>
                        <div className="space-y-2 rounded-md border border-border/50 p-2">
                          {reportSections.map(section => (
                            <div key={section.id} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                               <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab"/>
                               <Checkbox defaultChecked id={`section-${section.id}`} />
                               <Label htmlFor={`section-${section.id}`} className="flex-1 font-normal">{section.title}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                       <Button variant="outline" className="w-full">
                         <PlusCircle className="w-4 h-4 mr-2" />
                         Add Custom Section
                       </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="preview" className="mt-4">
                     <div className="h-[300px] overflow-y-auto p-4 bg-muted/30 rounded-md border border-border/50">
                        <h2 className="text-lg font-bold">Table of Contents</h2>
                        <ul className="list-disc list-inside text-sm text-chart-1 mb-4">
                           <li>Executive Summary</li>
                           <li>Evidence Overview</li>
                        </ul>
                        <h3 className="font-semibold mt-4">Executive Summary</h3>
                        <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus.</p>
                        <div className="text-center my-4 text-xs text-muted-foreground border-t border-dashed border-border/50 pt-2">
                          --- Page 2 ---
                        </div>
                        <h3 className="font-semibold">Evidence Overview</h3>
                        <p className="text-sm text-muted-foreground">Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.</p>
                     </div>
                  </TabsContent>

                  <TabsContent value="export" className="mt-4">
                    <div className="space-y-4">
                       <div>
                         <Label className="mb-2 block">Export Format</Label>
                         <div className="grid grid-cols-3 gap-2">
                            <Button variant="outline" className="bg-primary/10 text-primary">PDF</Button>
                            <Button variant="outline">DOCX</Button>
                            <Button variant="outline">HTML</Button>
                         </div>
                       </div>
                       <div>
                          <Label className="mb-2 block">Export Options</Label>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                               <Checkbox id="redaction" />
                               <Label htmlFor="redaction" className="font-normal flex items-center gap-2">
                                  <FileLock2 className="w-4 h-4"/> Apply Redaction Tools
                               </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                               <Checkbox id="coc" defaultChecked />
                               <Label htmlFor="coc" className="font-normal flex items-center gap-2">
                                  <FileLock2 className="w-4 h-4"/> Append Chain of Custody
                               </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                               <Checkbox id="signature" />
                               <Label htmlFor="signature" className="font-normal flex items-center gap-2">
                                  <PenSquare className="w-4 h-4"/> Add Digital Signature
                               </Label>
                            </div>
                          </div>
                       </div>
                       <Button className="w-full">
                         <Download className="w-4 h-4 mr-2"/>
                         Generate & Export Report
                       </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Entity & Link Analysis Card Starts Here */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-muted-foreground" />
                    Entity & Link Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative h-[150px] w-full">
                    {/* SVG Mockup of the graph */}
                    <svg width="100%" height="100%" viewBox="0 0 300 120">
                      {/* Faded background nodes and links */}
                      <circle cx="250" cy="80" r="12" fill="var(--color-muted)" />
                      <text x="250" y="84" textAnchor="middle" fontSize="8" fill="var(--color-muted-foreground)">BTC</text>
                      <line x1="150" y1="60" x2="250" y2="80" stroke="var(--color-border)" strokeWidth="1" />

                      {/* Highlighted Chain: Alice -> Bob -> Foreign Number */}
                      <line x1="40" y1="60" x2="150" y2="60" stroke="var(--color-primary)" strokeWidth="1.5" />
                      <line x1="150" y1="60" x2="260" y2="30" stroke="var(--color-primary)" strokeWidth="1.5" />
                      
                      <circle cx="40" cy="60" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
                      <text x="40" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="var(--color-primary)">Alice</text>
                      
                      <circle cx="150" cy="60" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
                      <text x="150" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="var(--color-primary)">Bob</text>
                      
                      <circle cx="260" cy="30" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
                      <text x="260" y="34" textAnchor="middle" fontSize="8" fontWeight="bold" fill="var(--color-primary)">+44...</text>
                    </svg>
                  </div>
                  <Link href="/link-analysis" className="mt-2">
                    <Button variant="outline" className="w-full">
                      Open Full Analysis
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              {/* Entity & Link Analysis Card Ends Here */}

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-muted-foreground" />
                    Data Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[188px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Tooltip
                        cursor={{ fill: "transparent" }}
                        contentStyle={{
                          background: "oklch(0.18 0.015 240)",
                          borderColor: "oklch(0.28 0.02 240)",
                          borderRadius: "0.5rem",
                        }}
                      />
                      <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={60}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                        ))}
                      </Pie>
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <Card className="border-border/50 flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        AI Query Assistant
                    </CardTitle>
                    <CardDescription>Ask questions in plain English to find evidence.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                    <div className="space-y-2">
                        <Textarea
                            placeholder="e.g., Show me chats about Bitcoin transactions"
                            className="min-h-[80px]"
                        />
                         <div className="flex items-center gap-2">
                            <Button className="w-full" onClick={() => setShowAiResults(true)}>
                                <Search className="w-4 h-4 mr-2" />
                                Submit Query
                            </Button>
                            <Button variant="outline" size="icon">
                                <Mic className="w-4 h-4" />
                            </Button>
                         </div>
                    </div>
                    {showAiResults && (
                        <div className="flex-1 space-y-3 overflow-y-auto rounded-md border border-border/50 p-3 bg-muted/30">
                            <p className="text-sm font-medium">Results for "chats about Bitcoin"</p>
                             <div className="p-2 rounded bg-background/50">
                                <div className="flex items-start gap-2">
                                   <MessageSquare className="w-4 h-4 mt-1 text-muted-foreground" />
                                   <p className="text-sm text-muted-foreground">
                                    "Hey, did you send the <strong className="p-0.5 rounded bg-primary/20 text-primary">Bitcoin</strong> payment? Address is 1A1zP1..."
                                    <span className="block text-xs mt-1">2024-10-03 21:15</span>
                                   </p>
                                </div>
                             </div>
                             <div className="p-2 rounded bg-background/50">
                                <div className="flex items-start gap-2">
                                   <MessageSquare className="w-4 h-4 mt-1 text-muted-foreground" />
                                   <p className="text-sm text-muted-foreground">
                                    "Transaction confirmed. The <strong className="p-0.5 rounded bg-primary/20 text-primary">BTC</strong> is on its way."
                                    <span className="block text-xs mt-1">2024-10-02 11:45</span>
                                   </p>
                                </div>
                             </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="border-border/50 flex-1">
              <CardHeader>
                <CardTitle>Geolocation Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-40 bg-muted rounded-md flex items-center justify-center">
                  <p className="text-sm text-muted-foreground">[Static Map Heatmap Placeholder]</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}