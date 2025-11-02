"use client";

import { UploadCloud, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { ChangeEvent, DragEvent, useState } from "react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageUpload: (dataUri: string) => void;
  imageUrl: string | null;
  isLoading: boolean;
}

export function ImageUploader({ onImageUpload, imageUrl, isLoading }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | null) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageUpload(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0] || null);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (isLoading) return;
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (isLoading) return;
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0] || null);
  };

  return (
    <Card
      className={cn(
        "flex-1 flex flex-col transition-colors duration-300 h-full",
        isDragging && !isLoading && "border-primary ring-2 ring-primary/50",
        isLoading && "cursor-not-allowed"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-primary" />
          Image
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 pt-0 flex-1 flex items-center justify-center">
        {imageUrl ? (
          <div className="relative w-full h-full min-h-[200px] md:min-h-[400px]">
            <Image src={imageUrl} alt="Uploaded image" fill style={{ objectFit: 'contain' }} className="rounded-lg" />
          </div>
        ) : (
          <div className={cn("text-center p-8 w-full border-2 border-dashed border-border rounded-lg", isLoading && "opacity-50")}>
            <Input id="image-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" disabled={isLoading} />
            <label htmlFor="image-upload" className={cn(isLoading ? "cursor-wait" : "cursor-pointer")}>
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <UploadCloud className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Upload an Image</h3>
                <p className="text-muted-foreground">Drag and drop, or click to browse</p>
              </div>
            </label>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
