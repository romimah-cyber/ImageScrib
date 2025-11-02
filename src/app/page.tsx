"use client";

import { useState } from "react";
import { extractTextFromImage } from "@/ai/flows/extract-text-from-image";
import { ImageUploader } from "@/components/image-scribe/image-uploader";
import { ExtractedTextView } from "@/components/image-scribe/extracted-text-view";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const handleImageUpload = async (dataUri: string) => {
    setImageUrl(dataUri);
    setExtractedText("");
    setIsLoading(true);

    try {
      const result = await extractTextFromImage({ imageDataUri: dataUri });
      setExtractedText(result.extractedText);
      if (!result.extractedText) {
        toast({
          title: "No text found",
          description: "We couldn't find any text in the uploaded image.",
        });
      }
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Extraction Failed",
        description: "Could not extract text from the image. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setImageUrl(null);
    setExtractedText("");
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center p-4 sm:p-8">
      <header className="w-full max-w-7xl mx-auto mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-primary font-headline">ImageScribe</h1>
        <p className="mt-2 text-lg text-muted-foreground">Instantly extract text from your images.</p>
      </header>

      <div className="w-full max-w-7xl flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ImageUploader onImageUpload={handleImageUpload} imageUrl={imageUrl} isLoading={isLoading} />
        <ExtractedTextView
          text={extractedText}
          onTextChange={setExtractedText}
          onClear={handleClear}
          isLoading={isLoading}
          hasImage={!!imageUrl}
        />
      </div>
    </main>
  );
}
