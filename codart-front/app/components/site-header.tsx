import { Link, NavLink } from 'react-router'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo Link */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="font-mono text-lg font-semibold tracking-tight text-foreground flex items-center">
            <img 
              src="/codart_logo.svg" 
              alt="Codart Logo" 
              className="h-[1em] w-auto" 
            />
          </span>
        </Link>

        {/* Navigation items using NavLink */}
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${
                isActive ? 'font-medium text-foreground' : ''
              }`
            }
          >
            Discover
          </NavLink>
          <NavLink
            to="/challenges"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${
                isActive ? 'font-medium text-foreground' : ''
              }`
            }
          >
            Challenges
          </NavLink>
          <NavLink
            to="/classes"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${
                isActive ? 'font-medium text-foreground' : ''
              }`
            }
          >
            Classes
          </NavLink>
          <NavLink
            to="/community"
            className={({ isActive }) =>
              `transition-colors hover:text-foreground ${
                isActive ? 'font-medium text-foreground' : ''
              }`
            }
          >
            Community
          </NavLink>
        </nav>

        {/* Action Links */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  )
}