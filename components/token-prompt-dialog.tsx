"use client"

import { useState } from "react"
import { useToken } from "@/app/context/token-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface TokenPromptDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function TokenPromptDialog({ open, onOpenChange, onSuccess }: TokenPromptDialogProps) {
  const { token: correctToken } = useToken();
  const [inputToken, setInputToken] = useState("");
  const [error, setError] = useState("");

  const handleVerify = () => {
    if (inputToken.toUpperCase() === correctToken?.toUpperCase()) {
      setError("");
      setInputToken("");
      onSuccess(); // Call the success callback
      onOpenChange(false); // Close the dialog
    } else {
      setError("Invalid token. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Session Token Required</DialogTitle>
          <DialogDescription>
            For security, please enter the 4-digit session token provided at login to proceed.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="token-input">Session Token</Label>
          <Input 
            id="token-input" 
            value={inputToken}
            onChange={(e) => setInputToken(e.target.value)}
            placeholder="e.g., A1B2"
            maxLength={4}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleVerify}>Verify & Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}