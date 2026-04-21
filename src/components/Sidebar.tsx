import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Library, Grid3X3, FolderHeart, Settings, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const navItems = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/library", label: "Prompt Library", icon: Library },
  { to: "/categories", label: "Categories", icon: Grid3X3 },
  { to: "/collections", label: "Collections", icon: FolderHeart },
];

const Sidebar = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="glass-panel fixed inset-y-0 left-0 z-40 hidden w-60 flex-col md:flex">
      <div className="flex h-16 items-center px-5">
        <Link to="/">
          <Logo size="default" />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border px-3 py-3 space-y-1">
        <Link
          to="/profile"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            pathname === "/profile"
              ? "bg-primary/20 text-primary"
              : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-destructive"
        >
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
