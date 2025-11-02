"use client";

import { Download, Copy, Trash2, FileText, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface ExtractedTextViewProps {
  text: string;
  onTextChange: (newText: string) => void;
  onClear: () => void;
  isLoading: boolean;
  hasImage: boolean;
}

export function ExtractedTextView({ text, onTextChange, onClear, isLoading, hasImage }: ExtractedTextViewProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "imagescribe-text.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    if (copied) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      toast({
        variant: "destructive",
        title: "Copy failed",
        description: "Could not copy text to clipboard.",
      });
    });
  };

  return (
    <Card className="flex-1 flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" />
          Extracted Text
        </CardTitle>
        {hasImage && (
          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" onClick={handleCopy} disabled={!text || isLoading || copied} aria-label="Copy text">
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={handleDownload} disabled={!text || isLoading} aria-label="Download text">
              <Download className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClear} disabled={isLoading} aria-label="Clear image and text">
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="p-6 pt-0 flex-1 flex flex-col">
        {isLoading ? (
          <div className="space-y-3 flex-1 pt-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ) : (
          <Textarea
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder={hasImage ? "Text will appear here..." : "Upload an image to extract text."}
            className="flex-1 resize-none text-base leading-relaxed"
            readOnly={!hasImage && !text}
          />
        )}
      </CardContent>
    </Card>
  );
}
