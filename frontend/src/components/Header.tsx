import type { User } from "../types";
import { Link } from "react-router-dom";
interface HeaderProps {
    user : User | null;
    onSignIn: () => void ;
    onSignOut: () => void;
    theme: "dark" | "light";
    onToggleTheme: () => void;
}
export default function Header({user, onSignIn, onSignOut, theme, onToggleTheme} : HeaderProps) {
    return(
        <header className="site-header">
          {/* Left side: the shop name / logo text */}
         <Link to="/" className="logo-link"><span className="logo">Shopping Platform</span></Link>

          {/* Right side: theme toggle + either the signed-in block or the sign-in button */}
          <div className="header-actions">
          {/* Shows the icon of the mode you will switch TO (sun in dark mode, moon in light mode) */}
          <Link to="/become-seller" className="nav-link">Become a Seller</Link>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              /* Sun icon (line style). aria-hidden: the button's aria-label already names it. */
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              /* Moon icon */
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          {user ? (
            <div className="user-block">
              {/* style: Add Product moved out of .user-text (hidden on phones) to the front of the user block, so sellers always see it. Same condition and same Link, only class names added. */}
              {user.role === "seller" && (
                <Link to="/CreateProduct" className="add-product-link"> <button className="add-product-btn">Add Product</button></Link>)}
              <img className="avatar" src={user.photo} alt="profile-photo" referrerPolicy="no-referrer" width={40} height={40}/>
              {/* Name and email stacked; this whole block is hidden on small screens */}
              <div className="user-text">
                <div className="user-name-row">
                  <span className="user-name">{user.name}</span>
                  {/* The badge only renders when the role is not empty */}
                  {user.role && <span className="role-badge">{user.role}</span>}
                </div>
                <span className="user-email">{user.email}</span>
              </div>
              <button className="btn btn-outline" onClick={onSignOut}>Sign Out</button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={onSignIn}>Sign in With Google</button>
          )}
          </div>
        </header>
    );
}
