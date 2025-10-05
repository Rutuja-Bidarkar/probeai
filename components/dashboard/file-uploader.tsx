"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { FileUp, CheckCircle2, AlertCircle, X, File, Loader2 } from "lucide-react"

interface UploadedFile {
  id: string
  file: File
  progress: number
  status: "uploading" | "processing" | "complete" | "error"
  error?: string
}

export function FileUploader() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const processFiles = useCallback((fileList: FileList | null) => {
    if (!fileList) return

    const newFiles: UploadedFile[] = Array.from(fileList).map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      progress: 0,
      status: "uploading",
    }))

    setFiles((prev) => [...prev, ...newFiles])

    // Simulate upload and processing for each new file
    newFiles.forEach((uploadedFile) => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 20
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          setFiles((prev) =>
            prev.map((f) => (f.id === uploadedFile.id ? { ...f, progress: 100, status: "processing" } : f)),
          )
          // Simulate processing and potential error
          setTimeout(() => {
            const isCorrupt = Math.random() > 0.8 // 20% chance of error
            setFiles((prev) =>
              prev.map((f) =>
                f.id === uploadedFile.id
                  ? {
                      ...f,
                      status: isCorrupt ? "error" : "complete",
                      error: isCorrupt ? "Corrupt file detected" : undefined,
                    }
                  : f,
              ),
            )
          }, 1500 + Math.random() * 1000)
        } else {
          setFiles((prev) => prev.map((f) => (f.id === uploadedFile.id ? { ...f, progress } : f)))
        }
      }, 200)
    })
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    processFiles(e.dataTransfer.files)
  }, [processFiles])
  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files)
  }, [processFiles])
  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  const getStatusIcon = (status: UploadedFile["status"]) => {
    switch (status) {
      case "uploading": return <Loader2 className="w-4 h-4 animate-spin text-chart-2" />
      case "processing": return <Loader2 className="w-4 h-4 animate-spin text-primary" />
      case "complete": return <CheckCircle2 className="w-4 h-4 text-chart-4" />
      case "error": return <AlertCircle className="w-4 h-4 text-destructive" />
    }
  }

  const getStatusText = (status: UploadedFile["status"]) => {
    switch (status) {
      case "uploading": return "Uploading..."
      case "processing": return "Processing..."
      case "complete": return "Complete"
      case "error": return "Error"
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>UFDR File Upload</CardTitle>
        <CardDescription>Drag and drop files or click to begin the analysis process.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? "border-primary bg-primary/5" : "border-border/50 hover:border-primary/50 hover:bg-muted/30"
          }`}
        >
          <input
            type="file"
            multiple
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".ufdr,.zip,.tar"
          />
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
              <FileUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold mb-1">Drop UFDR files here</p>
              <p className="text-sm text-muted-foreground">or click to browse your computer (batch uploads supported)</p>
            </div>
          </div>
        </div>

        {files.length > 0 && (
          <div>
            <h3 className="text-sm font-medium mb-3">Upload Queue</h3>
            <div className="space-y-3">
              {files.map((uploadedFile) => (
                <div key={uploadedFile.id} className="p-3 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <File className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{uploadedFile.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <div className="flex items-center gap-2 w-28">
                      {getStatusIcon(uploadedFile.status)}
                      <span className="text-xs text-muted-foreground">{getStatusText(uploadedFile.status)}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(uploadedFile.id)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  {uploadedFile.status !== "complete" && uploadedFile.error === undefined && (
                    <Progress value={uploadedFile.progress} className="h-1.5 mt-2" />
                  )}
                  {uploadedFile.status === "error" && (
                     <p className="text-xs text-destructive mt-1.5">{uploadedFile.error}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}