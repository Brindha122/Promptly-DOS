import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { usePrompts } from "../context/PromptContext";
import { useNavigate } from "react-router-dom";
import { User, Moon, Sun, LogOut, Library, Heart, CalendarDays, Pencil } from "lucide-react";
import { api } from "../lib/api";
import { Prompt } from "../data/types";
import { toast } from "sonner";

const Profile = () => {
  const { user, logout, updateProfile } = useAuth();
  const { isDark, toggle } = useTheme();
  const { prompts, collections } = usePrompts();
  const navigate = useNavigate();

  const [myPrompts, setMyPrompts] = useState<Prompt[]>([]);
  const [loadingMine, setLoadingMine] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const loadMyPrompts = async () => {
      try {
        setLoadingMine(true);
        const mine = await api.listPrompts({ mine_only: true });
        setMyPrompts(mine);
      } catch {
        setMyPrompts([]);
      } finally {
        setLoadingMine(false);
      }
    };

    loadMyPrompts();
  }, []);

  useEffect(() => {
    setProfileName(user?.name || "");
    setProfileEmail(user?.email || "");
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!profileEmail.trim()) {
      toast.error("Email is required");
      return;
    }

    setSavingProfile(true);
    const ok = await updateProfile({ name: profileName.trim(), email: profileEmail.trim() });
    setSavingProfile(false);
    if (!ok) {
      toast.error("Unable to update profile");
      return;
    }

    toast.success("Profile updated successfully");
    setIsEditingProfile(false);
  };

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <h1 className="font-display text-2xl font-bold text-foreground">Profile</h1>

      <div className="glass-panel rounded-2xl p-6 shadow-card space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <User size={24} />
            </div>
            <div className="space-y-1">
              <h2 className="font-display text-lg font-semibold text-card-foreground">{user?.name}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <CalendarDays size={12} /> Joined: {user?.joinedDate || "-"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsEditingProfile((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Pencil size={14} />
            {isEditingProfile ? "Close" : "Edit"}
          </button>
        </div>

        {isEditingProfile && (
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Name</label>
              <input
                value={profileName}
                onChange={(event) => setProfileName(event.target.value)}
                className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Email</label>
              <input
                type="email"
                value={profileEmail}
                onChange={(event) => setProfileEmail(event.target.value)}
                className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <div className="md:col-span-2 flex items-center gap-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingProfile ? "Saving..." : "Save changes"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileName(user?.name || "");
                  setProfileEmail(user?.email || "");
                  setIsEditingProfile(false);
                }}
                className="rounded-lg border border-border bg-background/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-xl p-5 shadow-soft text-center">
          <Library size={20} className="mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold text-card-foreground">{prompts.length}</p>
          <p className="text-xs text-muted-foreground">Total Visible Prompts</p>
        </div>
        <div className="glass-panel rounded-xl p-5 shadow-soft text-center">
          <Heart size={20} className="mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold text-card-foreground">{collections.length}</p>
          <p className="text-xs text-muted-foreground">Saved</p>
        </div>
        <div className="glass-panel rounded-xl p-5 shadow-soft text-center col-span-2 md:col-span-1">
          <Library size={20} className="mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold text-card-foreground">{myPrompts.length}</p>
          <p className="text-xs text-muted-foreground">Your Created Prompts</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6 shadow-card space-y-4">
        <h3 className="font-display text-sm font-semibold text-card-foreground">Your Created Prompts</h3>
        {loadingMine && <p className="text-sm text-muted-foreground">Loading your prompts...</p>}
        {!loadingMine && myPrompts.length === 0 && <p className="text-sm text-muted-foreground">You have not created any prompts yet.</p>}
        {!loadingMine && myPrompts.length > 0 && (
          <div className="space-y-2">
            {myPrompts.map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => navigate(`/prompt/${prompt.id}`)}
                className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-left transition-colors hover:bg-secondary/70"
              >
                <p className="text-sm font-semibold text-foreground">{prompt.title}</p>
                <p className="text-xs text-muted-foreground">{prompt.category} - {prompt.createdAt}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel rounded-2xl p-6 shadow-card space-y-4">
        <h3 className="font-display text-sm font-semibold text-card-foreground">Settings</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? <Moon size={18} className="text-muted-foreground" /> : <Sun size={18} className="text-muted-foreground" />}
            <span className="text-sm text-foreground">Dark Mode</span>
          </div>
          <button onClick={toggle} className={`relative h-6 w-11 rounded-full transition-colors ${isDark ? "bg-primary" : "bg-secondary"}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-sm transition-transform ${isDark ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </div>
        <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-secondary transition-colors">
          <LogOut size={16} /> Sign out
        </button>
      </div>
    </div>
  );
};

export default Profile;
