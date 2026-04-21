import { usePrompts } from "../context/PromptContext";
import PromptCard from "../components/PromptCard";
import { FolderHeart } from "lucide-react";

const Collections = () => {
  const { collections, isLoading } = usePrompts();

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Collections</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your saved and favorite prompts</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20">
          <p className="text-sm text-muted-foreground">Loading collections...</p>
        </div>
      ) : collections.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-20">
          <FolderHeart size={40} className="mb-3 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No saved prompts yet.</p>
          <p className="text-xs text-muted-foreground">Click the heart icon on any prompt to save it here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((p) => <PromptCard key={p.id} prompt={p} />)}
        </div>
      )}
    </div>
  );
};

export default Collections;
