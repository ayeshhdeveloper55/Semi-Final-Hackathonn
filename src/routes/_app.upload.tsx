import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, FileText, Mic, Image as ImageIcon, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_app/upload")({
  component: UploadPage,
});

function UploadPage() {
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string; progress: number }[]>([
    { name: "Organic-Chem-Ch7.pdf", size: "1.2 MB", progress: 100 },
    { name: "LinAlg-Eigen.pdf", size: "640 KB", progress: 72 },
  ]);

  function addMock() {
    setFiles((f) => [
      ...f,
      { name: "New-upload.pdf", size: "820 KB", progress: 12 },
    ]);
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">
          Upload
        </div>
        <h1 className="text-display text-4xl md:text-5xl mt-2">Add to your library.</h1>
        <p className="text-muted-foreground mt-2">
          PDFs, DOCs, images, even voice notes. We'll organize the rest.
        </p>
      </div>

      <Card
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          addMock();
        }}
        className={`p-12 border-dashed border-2 text-center transition ${
          drag ? "border-primary bg-primary/5" : "border-border"
        }`}
      >
        <div className="mx-auto h-14 w-14 rounded-full bg-primary/10 text-primary grid place-items-center">
          <Upload className="h-6 w-6" />
        </div>
        <h2 className="font-serif text-2xl mt-5">Drop files here</h2>
        <p className="text-sm text-muted-foreground mt-1">
          or click to browse · PDF, DOCX, TXT, MP3 up to 25MB
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button onClick={addMock}>
            <FileText className="h-4 w-4" /> Choose file
          </Button>
          <Button variant="outline" onClick={addMock}>
            <Mic className="h-4 w-4" /> Voice note
          </Button>
          <Button variant="outline" onClick={addMock}>
            <ImageIcon className="h-4 w-4" /> Image
          </Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-[1fr_auto] gap-3 items-end">
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Category
          </label>
          <Input
            placeholder="Chemistry, Math, History…"
            className="mt-2 bg-surface border-transparent"
          />
        </div>
        <Button variant="secondary">Apply to all</Button>
      </div>

      <Card className="p-6">
        <h3 className="font-serif text-xl mb-4">Uploads in progress</h3>
        <div className="space-y-4">
          {files.map((f, i) => (
            <div key={i}>
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{f.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {f.size} · {f.progress < 100 ? `${f.progress}%` : "Ready"}
                  </div>
                </div>
                <button
                  onClick={() => setFiles((x) => x.filter((_, j) => j !== i))}
                  className="h-7 w-7 grid place-items-center rounded-md hover:bg-surface"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-surface overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${f.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
