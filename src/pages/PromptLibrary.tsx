import { usePrompts } from "../context/PromptContext";
import PromptCard from "../components/PromptCard";
import { Search, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PromptLibrary = () => {
  const { prompts, isLoading } = usePrompts();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [visFilter, setVisFilter] = useState<"all" | "public" | "private">("all");

  const filtered = prompts
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.includes(search.toLowerCase())))
    .filter((p) => visFilter === "all" || p.visibility === visFilter);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Prompt Library</h1>
          <p className="mt-1 text-sm text-muted-foreground">{prompts.length} prompts available</p>
        </div>
        <button onClick={() => navigate("/create")} className="flex items-center gap-2 self-start rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90">
          <Plus size={16} /> Create Prompt
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search prompts..." className="w-full rounded-lg border border-input bg-background/70 py-2.5 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
        </div>
        <div className="flex gap-2">
          {(["all", "public", "private"] as const).map((v) => (
            <button key={v} onClick={() => setVisFilter(v)} className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${visFilter === v ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => <PromptCard key={p.id} prompt={p} />)}
      </div>
      {isLoading && <p className="py-12 text-center text-sm text-muted-foreground">Loading prompts...</p>}
      {!isLoading && filtered.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">No prompts found.</p>}
    </div>
  );
};

export default PromptLibrary;
