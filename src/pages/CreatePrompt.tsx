import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePrompts } from "../context/PromptContext";
import { categories } from "../data/mockData";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

const CreatePrompt = () => {
  const navigate = useNavigate();
  const { addPrompt } = usePrompts();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !category) {
      toast.error("Please fill in title, content, and category");
      return;
    }

    setSubmitting(true);
    const created = await addPrompt({
      title,
      description,
      content,
      category,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      visibility,
    });
    setSubmitting(false);

    if (!created) {
      toast.error("Unable to create prompt. Please try again.");
      return;
    }

    toast.success("Prompt created successfully!");
    navigate("/library");
  };

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Create Prompt</h1>
        <p className="mt-1 text-sm text-muted-foreground">Add a new prompt to your library</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel space-y-5 rounded-2xl p-6 shadow-card md:p-8">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Prompt title" className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-foreground">Prompt Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your prompt here. Use {placeholder} for dynamic fields." rows={6} className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition resize-none" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition">
              <option value="">Select category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">Tags</label>
            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="tag1, tag2, tag3" className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium text-foreground">Visibility</label>
          <div className="flex gap-3">
            {(["public", "private"] as const).map((v) => (
              <button key={v} type="button" onClick={() => setVisibility(v)} className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${visibility === v ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <button disabled={submitting} type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Creating Prompt..." : "Create Prompt"}
        </button>
      </form>
    </div>
  );
};

export default CreatePrompt;
