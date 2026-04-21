import { useParams, useNavigate } from "react-router-dom";
import { usePrompts } from "../context/PromptContext";
import { ArrowLeft, Copy, Heart, Share2 } from "lucide-react";
import { toast } from "sonner";
import { useState, useMemo } from "react";

const PromptDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPromptById, toggleFavorite, isLoading } = usePrompts();
  const prompt = getPromptById(id || "");

  // Extract placeholders
  const placeholders = useMemo(() => {
    if (!prompt) return [];
    const matches = prompt.content.match(/\{(\w+)\}/g);
    return matches ? [...new Set(matches.map((m) => m.slice(1, -1)))] : [];
  }, [prompt]);

  const [values, setValues] = useState<Record<string, string>>({});

  if (isLoading) {
    return <div className="py-20 text-center text-sm text-muted-foreground">Loading prompt...</div>;
  }

  if (!prompt) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Prompt not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-sm text-primary hover:underline">Go back</button>
      </div>
    );
  }

  const preview = placeholders.reduce((text, key) => text.split(`{${key}}`).join(values[key] || `[${key}]`), prompt.content);

  const handleCopy = () => {
    navigator.clipboard.writeText(preview);
    toast.success("Prompt copied!");
  };

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="glass-panel rounded-2xl p-6 shadow-card md:p-8">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-card-foreground md:text-2xl">{prompt.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{prompt.description}</p>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${prompt.visibility === "public" ? "bg-success/10 text-success" : "bg-secondary text-secondary-foreground"}`}>
            {prompt.visibility}
          </span>
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {prompt.tags.map((t) => (
            <span key={t} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">{t}</span>
          ))}
        </div>

        {placeholders.length > 0 && (
          <div className="mb-6 space-y-3 rounded-xl border border-border bg-background/70 p-4">
            <h3 className="text-sm font-semibold text-foreground">Fill in placeholders</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {placeholders.map((key) => (
                <div key={key}>
                  <label className="mb-1 block text-xs font-medium capitalize text-muted-foreground">{key.replace(/_/g, " ")}</label>
                  <input value={values[key] || ""} onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))} placeholder={`Enter ${key.replace(/_/g, " ")}`} className="w-full rounded-lg border border-input bg-card/70 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-6">
          <h3 className="mb-2 text-sm font-semibold text-foreground">Preview</h3>
          <div className="whitespace-pre-wrap rounded-xl border border-border bg-background/70 p-4 text-sm text-foreground leading-relaxed">
            {preview}
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={handleCopy} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90">
            <Copy size={16} /> Copy
          </button>
          <button onClick={async () => { await toggleFavorite(prompt.id); toast.success(prompt.isFavorite ? "Removed" : "Saved!"); }} className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${prompt.isFavorite ? "bg-primary/15 text-primary hover:bg-primary/20" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
            <Heart size={16} fill={prompt.isFavorite ? "currentColor" : "none"} /> {prompt.isFavorite ? "Saved" : "Save"}
          </button>
          <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success("Link copied!"); }} className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
            <Share2 size={16} /> Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptDetail;
