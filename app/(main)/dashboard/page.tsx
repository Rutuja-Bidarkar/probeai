
// "use client"

// import { useState } from "react"
// import Link from "next/link" // <-- Link imported
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { FileUploader } from "@/components/dashboard/file-uploader"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Textarea } from "@/components/ui/textarea"
// import {
//   Bell,
//   MessageSquare,
//   Phone,
//   Camera,
//   MapPin,
//   PieChart,
//   Search,
//   User,
//   GripVertical,
//   FileText,
//   PlusCircle,
//   PenSquare,
//   FileLock2,
//   Download,
//   Sparkles,
//   Mic,
//   Share2, // <-- New Icon
// } from "lucide-react"
// import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

// export default function DashboardPage() {
//   // State to simulate showing AI query results
//   const [showAiResults, setShowAiResults] = useState(false)

//   // topContacts data has been removed

//   const chartData = [
//     { name: "Chats", value: 45, color: "var(--color-chart-1)" },
//     { name: "Images", value: 30, color: "var(--color-chart-2)" },
//     { name: "Calls", value: 15, color: "var(--color-chart-3)" },
//     { name: "Other", value: 10, color: "var(--color-chart-5)" },
//   ]

//   const reportSections = [
//     { id: 1, title: "Executive Summary" },
//     { id: 2, title: "Evidence Overview" },
//     { id: 3, title: "Communications Analysis" },
//     { id: 4, title: "Timeline of Events" },
//     { id: 5, title: "Key Findings" },
//   ]

//   return (
//     <div className="flex flex-col h-full">
//       {/* Header Bar */}
//       <header className="flex h-16 items-center border-b border-border/50 bg-card/50 px-6 shrink-0 backdrop-blur-sm">
//         <div className="flex-1">
//           <h1 className="text-lg font-semibold">Case #2024-0891</h1>
//         </div>
//         <div className="flex flex-1 items-center justify-center">
//           <div className="relative w-full max-w-md">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input
//               placeholder="Ask a question about this case..."
//               className="pl-9 bg-background/50 border-border/80"
//             />
//           </div>
//         </div>
//         <div className="flex flex-1 items-center justify-end gap-4">
//           <Button variant="ghost" size="icon" className="relative">
//             <Bell className="w-5 h-5" />
//             <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
//           </Button>
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
//               <span className="font-semibold text-primary">U</span>
//             </div>
//             <span className="text-sm font-medium">Test User</span>
//           </div>
//         </div>
//       </header>

//       {/* Main Content Area */}
//       <main className="flex-1 p-6 space-y-6">
//         <FileUploader />

//         {/* Existing Dashboard Widgets Grid */}
//         <div className="grid grid-cols-12 gap-6">
//           {/* Left Column */}
//           <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            
//             {/* Report Builder Card */}
//             <Card className="border-border/50">
//               <CardHeader>
//                 <CardTitle>Report Builder</CardTitle>
//                 <CardDescription>Assemble, preview, and export your court-ready investigation report.</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <Tabs defaultValue="build">
//                   <TabsList className="grid w-full grid-cols-3">
//                     <TabsTrigger value="build">1. Build</TabsTrigger>
//                     <TabsTrigger value="preview">2. Preview</TabsTrigger>
//                     <TabsTrigger value="export">3. Export</TabsTrigger>
//                   </TabsList>
                  
//                   <TabsContent value="build" className="mt-4">
//                     <div className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label>Report Template</Label>
//                           <Select defaultValue="standard">
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select a template" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectItem value="standard">Standard Investigation</SelectItem>
//                               <SelectItem value="comms">Communications-Focused</SelectItem>
//                               <SelectItem value="financial">Financial Crimes</SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                         <div className="space-y-2">
//                            <Label>Automated Summary</Label>
//                            <Button variant="outline" className="w-full justify-start">
//                              <FileText className="w-4 h-4 mr-2" />
//                              Generate AI Summary
//                            </Button>
//                         </div>
//                       </div>

//                       <div>
//                         <Label className="mb-2 block">Report Sections (Drag to reorder)</Label>
//                         <div className="space-y-2 rounded-md border border-border/50 p-2">
//                           {reportSections.map(section => (
//                             <div key={section.id} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
//                                <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab"/>
//                                <Checkbox defaultChecked id={`section-${section.id}`} />
//                                <Label htmlFor={`section-${section.id}`} className="flex-1 font-normal">{section.title}</Label>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                        <Button variant="outline" className="w-full">
//                          <PlusCircle className="w-4 h-4 mr-2" />
//                          Add Custom Section
//                        </Button>
//                     </div>
//                   </TabsContent>

//                   <TabsContent value="preview" className="mt-4">
//                      <div className="h-[300px] overflow-y-auto p-4 bg-muted/30 rounded-md border border-border/50">
//                         <h2 className="text-lg font-bold">Table of Contents</h2>
//                         <ul className="list-disc list-inside text-sm text-chart-1 mb-4">
//                            <li>Executive Summary</li>
//                            <li>Evidence Overview</li>
//                         </ul>
//                         <h3 className="font-semibold mt-4">Executive Summary</h3>
//                         <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus.</p>
//                         <div className="text-center my-4 text-xs text-muted-foreground border-t border-dashed border-border/50 pt-2">
//                           --- Page 2 ---
//                         </div>
//                         <h3 className="font-semibold">Evidence Overview</h3>
//                         <p className="text-sm text-muted-foreground">Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.</p>
//                      </div>
//                   </TabsContent>

//                   <TabsContent value="export" className="mt-4">
//                     <div className="space-y-4">
//                        <div>
//                          <Label className="mb-2 block">Export Format</Label>
//                          <div className="grid grid-cols-3 gap-2">
//                             <Button variant="outline" className="bg-primary/10 text-primary">PDF</Button>
//                             <Button variant="outline">DOCX</Button>
//                             <Button variant="outline">HTML</Button>
//                          </div>
//                        </div>
//                        <div>
//                           <Label className="mb-2 block">Export Options</Label>
//                           <div className="space-y-3">
//                             <div className="flex items-center space-x-2">
//                                <Checkbox id="redaction" />
//                                <Label htmlFor="redaction" className="font-normal flex items-center gap-2">
//                                   <FileLock2 className="w-4 h-4"/> Apply Redaction Tools
//                                </Label>
//                             </div>
//                             <div className="flex items-center space-x-2">
//                                <Checkbox id="coc" defaultChecked />
//                                <Label htmlFor="coc" className="font-normal flex items-center gap-2">
//                                   <FileLock2 className="w-4 h-4"/> Append Chain of Custody
//                                </Label>
//                             </div>
//                             <div className="flex items-center space-x-2">
//                                <Checkbox id="signature" />
//                                <Label htmlFor="signature" className="font-normal flex items-center gap-2">
//                                   <PenSquare className="w-4 h-4"/> Add Digital Signature
//                                </Label>
//                             </div>
//                           </div>
//                        </div>
//                        <Button className="w-full">
//                          <Download className="w-4 h-4 mr-2"/>
//                          Generate & Export Report
//                        </Button>
//                     </div>
//                   </TabsContent>
//                 </Tabs>
//               </CardContent>
//             </Card>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//               {/* Entity & Link Analysis Card Starts Here */}
//               <Card className="border-border/50">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <Share2 className="w-5 h-5 text-muted-foreground" />
//                     Entity & Link Analysis
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="relative h-[150px] w-full">
//                     {/* SVG Mockup of the graph */}
//                     <svg width="100%" height="100%" viewBox="0 0 300 120">
//                       {/* Faded background nodes and links */}
//                       <circle cx="250" cy="80" r="12" fill="var(--color-muted)" />
//                       <text x="250" y="84" textAnchor="middle" fontSize="8" fill="var(--color-muted-foreground)">BTC</text>
//                       <line x1="150" y1="60" x2="250" y2="80" stroke="var(--color-border)" strokeWidth="1" />

//                       {/* Highlighted Chain: Alice -> Bob -> Foreign Number */}
//                       <line x1="40" y1="60" x2="150" y2="60" stroke="var(--color-primary)" strokeWidth="1.5" />
//                       <line x1="150" y1="60" x2="260" y2="30" stroke="var(--color-primary)" strokeWidth="1.5" />
                      
//                       <circle cx="40" cy="60" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
//                       <text x="40" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="var(--color-primary)">Alice</text>
                      
//                       <circle cx="150" cy="60" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
//                       <text x="150" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="var(--color-primary)">Bob</text>
                      
//                       <circle cx="260" cy="30" r="15" fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="2" />
//                       <text x="260" y="34" textAnchor="middle" fontSize="8" fontWeight="bold" fill="var(--color-primary)">+44...</text>
//                     </svg>
//                   </div>
//                   <Link href="/link-analysis" className="mt-2">
//                     <Button variant="outline" className="w-full">
//                       Open Full Analysis
//                     </Button>
//                   </Link>
//                 </CardContent>
//               </Card>
//               {/* Entity & Link Analysis Card Ends Here */}

//               <Card className="border-border/50">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <PieChart className="w-5 h-5 text-muted-foreground" />
//                     Data Breakdown
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="h-[188px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <RechartsPieChart>
//                       <Tooltip
//                         cursor={{ fill: "transparent" }}
//                         contentStyle={{
//                           background: "oklch(0.18 0.015 240)",
//                           borderColor: "oklch(0.28 0.02 240)",
//                           borderRadius: "0.5rem",
//                         }}
//                       />
//                       <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={60}>
//                         {chartData.map((entry, index) => (
//                           <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
//                         ))}
//                       </Pie>
//                     </RechartsPieChart>
//                   </ResponsiveContainer>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
//             <Card className="border-border/50 flex flex-col">
//                 <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                         <Sparkles className="w-5 h-5 text-primary" />
//                         AI Query Assistant
//                     </CardTitle>
//                     <CardDescription>Ask questions in plain English to find evidence.</CardDescription>
//                 </CardHeader>
//                 <CardContent className="flex-1 flex flex-col gap-4">
//                     <div className="space-y-2">
//                         <Textarea
//                             placeholder="e.g., Show me chats about Bitcoin transactions"
//                             className="min-h-[80px]"
//                         />
//                          <div className="flex items-center gap-2">
//                             <Button className="w-full" onClick={() => setShowAiResults(true)}>
//                                 <Search className="w-4 h-4 mr-2" />
//                                 Submit Query
//                             </Button>
//                             <Button variant="outline" size="icon">
//                                 <Mic className="w-4 h-4" />
//                             </Button>
//                          </div>
//                     </div>
//                     {showAiResults && (
//                         <div className="flex-1 space-y-3 overflow-y-auto rounded-md border border-border/50 p-3 bg-muted/30">
//                             <p className="text-sm font-medium">Results for "chats about Bitcoin"</p>
//                              <div className="p-2 rounded bg-background/50">
//                                 <div className="flex items-start gap-2">
//                                    <MessageSquare className="w-4 h-4 mt-1 text-muted-foreground" />
//                                    <p className="text-sm text-muted-foreground">
//                                     "Hey, did you send the <strong className="p-0.5 rounded bg-primary/20 text-primary">Bitcoin</strong> payment? Address is 1A1zP1..."
//                                     <span className="block text-xs mt-1">2024-10-03 21:15</span>
//                                    </p>
//                                 </div>
//                              </div>
//                              <div className="p-2 rounded bg-background/50">
//                                 <div className="flex items-start gap-2">
//                                    <MessageSquare className="w-4 h-4 mt-1 text-muted-foreground" />
//                                    <p className="text-sm text-muted-foreground">
//                                     "Transaction confirmed. The <strong className="p-0.5 rounded bg-primary/20 text-primary">BTC</strong> is on its way."
//                                     <span className="block text-xs mt-1">2024-10-02 11:45</span>
//                                    </p>
//                                 </div>
//                              </div>
//                         </div>
//                     )}
//                 </CardContent>
//             </Card>

//             <Card className="border-border/50 flex-1">
//               <CardHeader>
//                 <CardTitle>Geolocation Overview</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-40 bg-muted rounded-md flex items-center justify-center">
//                   <p className="text-sm text-muted-foreground">[Static Map Heatmap Placeholder]</p>
//                 </div>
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
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileUploader } from "@/components/dashboard/file-uploader"
import { TokenPromptDialog } from "@/components/token-prompt-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import {
  Bell,
  MessageSquare,
  PieChart,
  Search,
  GripVertical,
  FileText,
  PlusCircle,
  PenSquare,
  FileLock2,
  Download,
  Sparkles,
  Mic,
  Share2,
} from "lucide-react"
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

export default function DashboardPage() {
  const router = useRouter();
  const [showAiResults, setShowAiResults] = useState(false);
  const [isTokenPromptOpen, setIsTokenPromptOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const handleProtectedAction = (action: () => void) => {
    setPendingAction(() => action);
    setIsTokenPromptOpen(true);
  };

  const chartData = [
    { name: "Chats", value: 45, color: "var(--color-chart-1)" },
    { name: "Images", value: 30, color: "var(--color-chart-2)" },
    { name: "Calls", value: 15, color: "var(--color-chart-3)" },
    { name: "Other", value: 10, color: "var(--color-chart-5)" },
  ];

  const reportSections = [
    { id: 1, title: "Executive Summary" },
    { id: 2, title: "Evidence Overview" },
    { id: 3, title: "Communications Analysis" },
    { id: 4, title: "Timeline of Events" },
    { id: 5, title: "Key Findings" },
  ];

  return (
    <>
      <TokenPromptDialog
        open={isTokenPromptOpen}
        onOpenChange={setIsTokenPromptOpen}
        onSuccess={() => {
          if (pendingAction) {
            pendingAction();
          }
        }}
      />
      <div className="flex flex-col h-full">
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
                <span className="font-semibold text-primary">U</span>
              </div>
              <span className="text-sm font-medium">Test User</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          <div onClick={() => handleProtectedAction(() => router.push('/upload'))} className="cursor-pointer">
            <FileUploader />
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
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

                    {/* REPORT BUILDER TABS CONTENT RESTORED BELOW */}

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
                                <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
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
                                <FileLock2 className="w-4 h-4" /> Apply Redaction Tools
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="coc" defaultChecked />
                              <Label htmlFor="coc" className="font-normal flex items-center gap-2">
                                <FileLock2 className="w-4 h-4" /> Append Chain of Custody
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="signature" />
                              <Label htmlFor="signature" className="font-normal flex items-center gap-2">
                                <PenSquare className="w-4 h-4" /> Add Digital Signature
                              </Label>
                            </div>
                          </div>
                        </div>
                        <Button className="w-full" onClick={() => handleProtectedAction(() => alert("Verified! This would now generate the report..."))}>
                          <Download className="w-4 h-4 mr-2" />
                          Generate & Export Report
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Share2 className="w-5 h-5 text-muted-foreground" />
                      Entity & Link Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-[150px] w-full">
                      <svg width="100%" height="100%" viewBox="0 0 300 120">
                        <circle cx="250" cy="80" r="12" fill="var(--color-muted)" />
                        <text x="250" y="84" textAnchor="middle" fontSize="8" fill="var(--color-muted-foreground)">BTC</text>
                        <line x1="150" y1="60" x2="250" y2="80" stroke="var(--color-border)" strokeWidth="1" />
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
                    <Button variant="outline" className="w-full mt-2" onClick={() => handleProtectedAction(() => router.push('/link-analysis'))}>
                      Open Full Analysis
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-muted-foreground" />
                      Data Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="h-[226px]">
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
    </>
  )
}