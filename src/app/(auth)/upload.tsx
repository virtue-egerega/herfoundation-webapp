"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Upload File</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
            <p className="text-muted-foreground">Drag and drop your file here, or click to select</p>
            <Input type="file" className="hidden" id="file-upload" />
            <label htmlFor="file-upload">
              <Button variant="outline" className="mt-2">Select File</Button>
            </label>
          </div>
          <Button className="w-full">Upload</Button>
        </CardContent>
      </Card>
    </div>
  );
}
