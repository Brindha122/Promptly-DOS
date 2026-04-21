import { iconMap } from "../data/mockData";
import { Category } from "../data/types";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ category }: { category: Category }) => {
  const navigate = useNavigate();
  const Icon = iconMap[category.icon];

  return (
    <button
      onClick={() => navigate(`/categories/${category.id}`)}
      className="group flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 text-left shadow-soft transition-all hover:shadow-card hover:border-primary/30 hover:-translate-y-0.5"
    >
      <div className="rounded-lg bg-accent p-2.5 text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {Icon && <Icon size={20} />}
      </div>
      <div>
        <h3 className="font-display text-sm font-semibold text-card-foreground">{category.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{category.description}</p>
      </div>
      <span className="text-xs font-medium text-primary">{category.promptCount} prompts</span>
    </button>
  );
};

export default CategoryCard;
