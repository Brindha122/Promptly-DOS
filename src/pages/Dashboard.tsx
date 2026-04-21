import { useAuth } from "../context/AuthContext";
import { usePrompts } from "../context/PromptContext";
import { categories, iconMap } from "../data/mockData";
import { Plus, ArrowRight, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PromptCardCompact from "../components/PromptCardCompact";
import { useEffect, useState } from "react";
import { Category } from "../data/types";
import { api } from "../lib/api";

const Dashboard = () => {
  const { user } = useAuth();
  const { prompts, isLoading } = usePrompts();
  const navigate = useNavigate();
  const [categoryList, setCategoryList] = useState<Category[]>(categories);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [visibilityFilter, setVisibilityFilter] = useState<"all" | "public" | "private">("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const fromApi = await api.categories();
        setCategoryList(fromApi);
      } catch {
        setCategoryList(categories);
      }
    };

    loadCategories();
  }, []);

  const topCategories = categoryList.slice(0, 6);
  const filteredPrompts = prompts
    .filter((prompt) => visibilityFilter === "all" || prompt.visibility === visibilityFilter)
    .filter((prompt) => categoryFilter === "all" || prompt.category === categoryFilter);
  const recentPrompts = filteredPrompts.slice(0, 3);
  const hasActiveFilters = visibilityFilter !== "all" || categoryFilter !== "all";

  return (
    <div className="animate-fade-in space-y-8">
      {/* Hero greeting */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Good Afternoon, {user?.name?.split(" ")[0]?.charAt(0).toUpperCase() + user?.name?.split(" ")[0]?.slice(1) || "There"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Discover, manage, and execute your favorite AI prompts.
          </p>
        </div>
        <button
          onClick={() => navigate("/create")}
          className="flex items-center gap-2 self-start rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          <Plus size={16} /> New Prompt
        </button>
      </div>

      {/* Browse Categories */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-foreground">Browse Categories</h2>
          <button
            onClick={() => navigate("/categories")}
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6">
          {topCategories.map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/categories/${cat.id}`)}
                className="glass-panel group flex flex-col items-center gap-2 rounded-xl p-4 text-center shadow-soft transition-all hover:shadow-card hover:border-primary/30 hover:-translate-y-0.5"
              >
                <div className="rounded-lg bg-accent p-2.5 text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {Icon && <Icon size={20} />}
                </div>
                <span className="font-display text-sm font-semibold text-card-foreground">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.promptCount} Prompts</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recently Added Prompts */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-foreground">Recently Added Prompts</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFilterOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${hasActiveFilters ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary/15" : "border-border bg-background/60 text-muted-foreground hover:bg-secondary"}`}
            >
              <Filter size={13} /> Filters
            </button>
            <button
              onClick={() => navigate("/library")}
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Browse library <ArrowRight size={14} />
            </button>
          </div>
        </div>
        {isFilterOpen && (
          <div className="glass-panel mb-4 grid grid-cols-1 gap-3 rounded-xl p-4 md:grid-cols-[1fr_1fr_auto]">
            <select
              value={visibilityFilter}
              onChange={(event) => setVisibilityFilter(event.target.value as "all" | "public" | "private")}
              className="rounded-lg border border-input bg-background/70 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
            >
              <option value="all">All visibility</option>
              <option value="public">Public only</option>
              <option value="private">Private only</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="rounded-lg border border-input bg-background/70 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
            >
              <option value="all">All categories</option>
              {categoryList.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setVisibilityFilter("all");
                setCategoryFilter("all");
              }}
              className="rounded-lg border border-border bg-background/60 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
            >
              Clear
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentPrompts.map((prompt) => (
            <PromptCardCompact key={prompt.id} prompt={prompt} />
          ))}
        </div>
        {isLoading && <p className="text-sm text-muted-foreground">Loading recent prompts...</p>}
        {!isLoading && recentPrompts.length === 0 && <p className="text-sm text-muted-foreground">No prompts match the selected filters.</p>}
      </section>
    </div>
  );
};

export default Dashboard;
