import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FancyLogoutButton from "@/components/FancyLogoutButton";
import { useNavigate } from "react-router-dom";
const navItems = [
  { path: "/dashboard", label: "Dashboard" },
  { path: "/notes", label: "Notes" },
  { path: "/revision-queue", label: "Revision Queue" },

];

const Navbar = () => {
  const location = useLocation();
  // Placeholder: not logged in if at /login or /signup
  const isAuth = !(location.pathname === "/login" || location.pathname === "/signup");
  return (
    <nav className="w-full border-b p-4 flex items-center justify-between sticky top-0 z-50 glass-strong">
      <div className="flex flex-col">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-teal-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
          🧠 StudyFlow
        </Link>
        <span className="text-xs text-muted-foreground">by @ayushkumarpandey</span>
      </div>
      <div className="flex gap-2 items-center">
        {isAuth ? (
          <>
            {navItems.map(({ path, label }) => (
              <Button
                key={path}
                asChild
                variant={location.pathname === path ? "default" : "ghost"}
                size="sm"
                className={
                  location.pathname === path
                    ? "bg-blue-500 hover:bg-blue-600 text-white shadow-md transition-all duration-300"
                    : "hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300"
                }
              >
                <Link to={path}>{label}</Link>
              </Button>
            ))}
            <FancyLogoutButton />
          </>
        ) : (
          <>
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/signup">Sign Up</Link>
            </Button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;