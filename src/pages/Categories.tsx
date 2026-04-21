import { categories, iconMap } from "../data/mockData";
import { Search, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Category } from "../data/types";
import { api } from "../lib/api";

const Categories = () => {
  const [search, setSearch] = useState("");
  const [categoryList, setCategoryList] = useState<Category[]>(categories);
  const navigate = useNavigate();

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

  const filtered = categoryList.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Prompt Categories</h1>
        <p className="mt-1 text-sm text-muted-foreground">Browse and discover prompts organized by domain and use-case.</p>
      </div>

      {/* Search */}
      <div className="relative max-w-lg">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Find templates, categories, or specific topics..."
          className="w-full rounded-lg border border-input bg-background/70 py-2.5 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition"
        />
      </div>

      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-foreground">Featured Domains</h2>
        <button className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          View all lists <ArrowRight size={14} />
        </button>
      </div>

      {/* Category cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((cat) => {
          const Icon = iconMap[cat.icon];
          return (
            <div
              key={cat.id}
              className="glass-panel group flex flex-col rounded-xl p-5 shadow-soft transition-all hover:shadow-card hover:border-primary/20"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="rounded-lg bg-accent p-2.5 text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {Icon && <Icon size={20} />}
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                  {cat.promptCount} Prompts
                </span>
              </div>
              <h3 className="mb-1 font-display text-base font-semibold text-card-foreground">{cat.name}</h3>
              <p className="mb-4 text-xs text-muted-foreground line-clamp-2">{cat.description}</p>
              <button
                onClick={() => navigate(`/categories/${cat.id}`)}
                className="mt-auto flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Browse Library <ArrowRight size={14} />
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted-foreground">No categories found.</p>
      )}
    </div>
  );
};

export default Categories;
