import { Copy, Pencil, Eye } from "lucide-react";
import { Prompt } from "../data/types";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const PromptCardCompact = ({ prompt }: { prompt: Prompt }) => {
  const navigate = useNavigate();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    toast.success("Prompt copied to clipboard!");
  };

  // Extract a short preview of the prompt content
  const preview = prompt.content.length > 60 ? prompt.content.slice(0, 60) + "..." : prompt.content;

  return (
    <div className="glass-panel group flex flex-col rounded-xl p-5 shadow-soft transition-all hover:shadow-card hover:border-primary/20">
      {/* Header */}
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-display text-sm font-semibold text-card-foreground line-clamp-1">{prompt.title}</h3>
        <span
          className={`flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
            prompt.visibility === "public"
              ? "bg-success/10 text-success"
              : "bg-primary/10 text-primary"
          }`}
        >
          {prompt.visibility}
        </span>
      </div>

      {/* Description */}
      <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{prompt.description}</p>

      {/* Tags */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {prompt.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
            {tag}
          </span>
        ))}
        <span className="rounded-md bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground capitalize">
          {prompt.category.replace("-", " ")}
        </span>
      </div>

      {/* Preview */}
      <p className="mb-4 rounded-lg bg-secondary/50 px-3 py-2 text-xs text-muted-foreground italic line-clamp-2">
        {preview}
      </p>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
        <span className="text-[11px] text-muted-foreground">
          {prompt.createdAt}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigate(`/prompt/${prompt.id}`)}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            title="View"
          >
            <Eye size={14} />
          </button>
          <button
            onClick={() => navigate(`/prompt/${prompt.id}`)}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            <Copy size={12} /> Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptCardCompact;
