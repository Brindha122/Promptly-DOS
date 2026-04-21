import { Moon, Sun, Bell, Menu, X, Home, Library, Grid3X3, FolderHeart, Settings, LogOut } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";
import { useState } from "react";

const mobileNavItems = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/library", label: "Prompt Library", icon: Library },
  { to: "/categories", label: "Categories", icon: Grid3X3 },
  { to: "/collections", label: "Collections", icon: FolderHeart },
  { to: "/profile", label: "Settings", icon: Settings },
];

const TopBar = () => {
  const { isDark, toggle } = useTheme();
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="glass-panel sticky top-0 z-30 flex h-16 items-center gap-4 px-4 lg:px-8">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-muted-foreground md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="md:hidden">
          <Logo size="small" />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={toggle}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground">
            <Bell size={18} />
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            title="Profile"
          >
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <nav className="glass-panel fixed inset-0 top-16 z-40 px-4 py-3 md:hidden animate-fade-in overflow-y-auto">
          <div className="relative mb-4">
            <button
              onClick={() => { setMobileOpen(false); navigate("/profile"); }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
            >
              <Settings size={18} />
              Profile
            </button>
          </div>
          {mobileNavItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                pathname === to
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-secondary/80"
          >
            <LogOut size={18} />
            Log out
          </button>
        </nav>
      )}
    </>
  );
};

export default TopBar;
