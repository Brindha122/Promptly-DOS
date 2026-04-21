import { Eye, Copy, Pencil, Heart, Share2 } from "lucide-react";
import { Prompt } from "../data/types";
import { useNavigate } from "react-router-dom";
import { usePrompts } from "../context/PromptContext";
import { toast } from "sonner";

const PromptCard = ({ prompt }: { prompt: Prompt }) => {
  const navigate = useNavigate();
  const { toggleFavorite } = usePrompts();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    toast.success("Prompt copied to clipboard!");
  };

  const handleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleFavorite(prompt.id);
    toast.success(prompt.isFavorite ? "Removed from collections" : "Saved to collections!");
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/prompt/${prompt.id}`);
    toast.success("Link copied to clipboard!");
  };

  return (
    <div className="glass-panel group flex flex-col rounded-xl p-5 shadow-soft transition-all hover:shadow-card hover:border-primary/20">
      <div className="mb-3 flex items-start justify-between">
        <h3 className="font-display text-sm font-semibold text-card-foreground line-clamp-1">{prompt.title}</h3>
        <span
          className={`ml-2 flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            prompt.visibility === "public"
              ? "bg-success/10 text-success"
              : "bg-secondary text-secondary-foreground"
          }`}
        >
          {prompt.visibility}
        </span>
      </div>
      <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{prompt.description}</p>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {prompt.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-1 border-t border-border pt-3">
        <button onClick={() => navigate(`/prompt/${prompt.id}`)} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" title="View">
          <Eye size={15} />
        </button>
        <button onClick={handleCopy} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" title="Copy">
          <Copy size={15} />
        </button>
        <button onClick={() => navigate(`/prompt/${prompt.id}`)} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" title="Edit">
          <Pencil size={15} />
        </button>
        <button onClick={handleFavorite} className={`rounded-md p-1.5 transition-colors ${prompt.isFavorite ? "text-primary" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"}`} title="Favorite">
          <Heart size={15} fill={prompt.isFavorite ? "currentColor" : "none"} />
        </button>
        <button onClick={handleShare} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" title="Share">
          <Share2 size={15} />
        </button>
      </div>
    </div>
  );
};

export default PromptCard;
