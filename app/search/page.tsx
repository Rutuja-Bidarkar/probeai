"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Mic,
  Clock,
  TrendingUp,
  Shield,
  Bell,
  ArrowLeft,
  MessageSquare,
  Phone,
  ImageIcon,
  FileText,
  Flag,
  Download,
  ExternalLink,
  MapPin,
  User,
  Calendar,
  Hash,
} from "lucide-react"
import Link from "next/link"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const suggestions = [
    { text: "Find crypto addresses", icon: Hash },
    { text: "Foreign number communications", icon: Phone },
    { text: "Deleted messages", icon: MessageSquare },
    { text: "Images with GPS data", icon: MapPin },
    { text: "Contacts with criminal records", icon: User },
    { text: "Communications after midnight", icon: Clock },
  ]

  const searchHistory = [
    { query: "Messages containing 'meeting location'", time: "2 hours ago", results: 23 },
    { query: "Calls to international numbers", time: "Yesterday", results: 47 },
    { query: "Images taken at crime scene coordinates", time: "2 days ago", results: 12 },
    { query: "Encrypted messaging apps", time: "3 days ago", results: 3 },
  ]

  const mockResults = {
    chats: [
      {
        id: 1,
        app: "WhatsApp",
        contact: "Unknown Contact",
        number: "+44 7700 900123",
        message: "Meet at the usual spot tomorrow at 8pm. Bring the package.",
        timestamp: "2024-03-15 19:42:33",
        flagged: true,
        matches: ["meeting", "package"],
      },
      {
        id: 2,
        app: "Signal",
        contact: "Alex M.",
        number: "+1 555-0123",
        message: "The transaction went through. Check your wallet address: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
        timestamp: "2024-03-15 14:22:11",
        flagged: true,
        matches: ["transaction", "wallet address"],
      },
      {
        id: 3,
        app: "Telegram",
        contact: "John D.",
        number: "+44 7700 900456",
        message: "Can you send me the documents we discussed? Need them by Friday.",
        timestamp: "2024-03-14 10:15:47",
        flagged: false,
        matches: ["documents"],
      },
    ],
    calls: [
      {
        id: 1,
        type: "Outgoing",
        contact: "Unknown",
        number: "+44 7700 900123",
        duration: "4m 32s",
        timestamp: "2024-03-15 20:15:00",
        flagged: true,
      },
      {
        id: 2,
        type: "Incoming",
        contact: "Alex M.",
        number: "+1 555-0123",
        duration: "12m 08s",
        timestamp: "2024-03-15 14:30:22",
        flagged: false,
      },
    ],
    images: [
      {
        id: 1,
        filename: "IMG_2847.jpg",
        location: "51.5074° N, 0.1278° W (London, UK)",
        timestamp: "2024-03-15 18:45:12",
        flagged: true,
      },
      {
        id: 2,
        filename: "IMG_2848.jpg",
        location: "No GPS data",
        timestamp: "2024-03-15 19:02:33",
        flagged: false,
      },
    ],
    documents: [
      {
        id: 1,
        filename: "financial_records.pdf",
        size: "2.4 MB",
        timestamp: "2024-03-14 16:20:11",
        flagged: true,
      },
      {
        id: 2,
        filename: "notes.txt",
        size: "12 KB",
        timestamp: "2024-03-13 09:15:44",
        flagged: false,
      },
    ],
  }

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    setHasSearched(true)
  }

  const toggleVoice = () => {
    setIsListening(!isListening)
    // Simulate voice recognition
    if (!isListening) {
      setTimeout(() => {
        setQuery("Find all communications with foreign numbers")
        setIsListening(false)
      }, 2000)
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
                <h1 className="text-xl font-bold">AI-Powered Search</h1>
                <p className="text-sm text-muted-foreground">Natural language forensic analysis</p>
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
            {/* Query Suggestions */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Quick Queries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {suggestions.map((suggestion, index) => {
                    const Icon = suggestion.icon
                    return (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full justify-start text-sm h-auto py-2 px-3"
                        onClick={() => handleSearch(suggestion.text)}
                      >
                        <Icon className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span className="text-left text-balance">{suggestion.text}</span>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Search History */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Recent Searches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {searchHistory.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(item.query)}
                        className="w-full text-left p-3 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                      >
                        <p className="text-sm font-medium mb-1 text-balance">{item.query}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{item.time}</span>
                          <Badge variant="outline" className="text-xs">
                            {item.results} results
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search Bar */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
                      placeholder="Ask anything... e.g., 'Find all messages mentioning crypto addresses'"
                      className="pl-10 pr-12 h-12 text-base"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`absolute right-1 top-1/2 -translate-y-1/2 ${isListening ? "text-destructive" : ""}`}
                      onClick={toggleVoice}
                    >
                      <Mic className={`w-5 h-5 ${isListening ? "animate-pulse" : ""}`} />
                    </Button>
                  </div>
                  <Button
                    onClick={() => handleSearch(query)}
                    className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Search
                  </Button>
                </div>
                {isListening && (
                  <p className="text-sm text-muted-foreground mt-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                    Listening...
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Results */}
            {hasSearched ? (
              <Card className="border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Search Results</CardTitle>
                      <CardDescription>Found 85 items matching your query</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="chats" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="chats" className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Chats ({mockResults.chats.length})
                      </TabsTrigger>
                      <TabsTrigger value="calls" className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Calls ({mockResults.calls.length})
                      </TabsTrigger>
                      <TabsTrigger value="images" className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        Images ({mockResults.images.length})
                      </TabsTrigger>
                      <TabsTrigger value="documents" className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Documents ({mockResults.documents.length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="chats" className="mt-6">
                      <div className="space-y-4">
                        {mockResults.chats.map((chat) => (
                          <div
                            key={chat.id}
                            className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-background border border-border/50">
                                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                  <p className="font-semibold text-sm">{chat.contact}</p>
                                  <p className="text-xs text-muted-foreground">{chat.number}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {chat.flagged && (
                                  <Badge variant="destructive" className="text-xs">
                                    <Flag className="w-3 h-3 mr-1" />
                                    Flagged
                                  </Badge>
                                )}
                                <Badge variant="outline" className="text-xs">
                                  {chat.app}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm mb-3 leading-relaxed">{chat.message}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Calendar className="w-3 h-3" />
                                {chat.timestamp}
                              </div>
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm" className="h-8">
                                  <Flag className="w-3 h-3 mr-1" />
                                  Flag
                                </Button>
                                <Button variant="ghost" size="sm" className="h-8">
                                  <ExternalLink className="w-3 h-3 mr-1" />
                                  View Full
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="calls" className="mt-6">
                      <div className="space-y-4">
                        {mockResults.calls.map((call) => (
                          <div
                            key={call.id}
                            className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-background border border-border/50">
                                  <Phone className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                  <p className="font-semibold text-sm">{call.contact}</p>
                                  <p className="text-xs text-muted-foreground">{call.number}</p>
                                  <div className="flex items-center gap-3 mt-1">
                                    <Badge variant="outline" className="text-xs">
                                      {call.type}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">{call.duration}</span>
                                    <span className="text-xs text-muted-foreground">{call.timestamp}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                {call.flagged && (
                                  <Badge variant="destructive" className="text-xs">
                                    <Flag className="w-3 h-3 mr-1" />
                                    Flagged
                                  </Badge>
                                )}
                                <Button variant="ghost" size="sm" className="h-8">
                                  <Flag className="w-3 h-3 mr-1" />
                                  Flag
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="images" className="mt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockResults.images.map((image) => (
                          <div
                            key={image.id}
                            className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg bg-background border border-border/50">
                                <ImageIcon className="w-4 h-4 text-muted-foreground" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm mb-1">{image.filename}</p>
                                <div className="space-y-1">
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {image.location}
                                  </p>
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {image.timestamp}
                                  </p>
                                </div>
                                <div className="flex gap-2 mt-3">
                                  {image.flagged && (
                                    <Badge variant="destructive" className="text-xs">
                                      Flagged
                                    </Badge>
                                  )}
                                  <Button variant="ghost" size="sm" className="h-7 text-xs">
                                    View
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="documents" className="mt-6">
                      <div className="space-y-4">
                        {mockResults.documents.map((doc) => (
                          <div
                            key={doc.id}
                            className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-background border border-border/50">
                                  <FileText className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                  <p className="font-semibold text-sm">{doc.filename}</p>
                                  <div className="flex items-center gap-3 mt-1">
                                    <span className="text-xs text-muted-foreground">{doc.size}</span>
                                    <span className="text-xs text-muted-foreground">{doc.timestamp}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                {doc.flagged && (
                                  <Badge variant="destructive" className="text-xs">
                                    <Flag className="w-3 h-3 mr-1" />
                                    Flagged
                                  </Badge>
                                )}
                                <Button variant="ghost" size="sm" className="h-8">
                                  <Download className="w-3 h-3 mr-1" />
                                  Download
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border/50">
                <CardContent className="p-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                      <Search className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold mb-2">Start Your Investigation</p>
                      <p className="text-sm text-muted-foreground text-balance">
                        Use natural language to search through forensic data. Try asking about specific communications,
                        locations, or patterns.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
