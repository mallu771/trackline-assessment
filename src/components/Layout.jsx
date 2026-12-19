
import { useEffect, useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import {
  Activity,
  Bell,
  CircleHelp,
  Inbox,
  LayoutDashboard,
  Settings2,
  SquareKanban,
  Zap,
  ChevronDown,
  UserRound,
  LogOut,
  Building2,
  Sun,
  Moon,
  User,
  Menu,
X,
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/issues', label: 'All issues', icon: Inbox },
]

const defaultProfile = {
  name: 'Mallikarjun',
  role: 'Frontend Engineer',
}

function getSavedProfile() {
  try {
    const saved = JSON.parse(
      localStorage.getItem('trackline-profile') || 'null'
    )

    return {
      ...defaultProfile,
      ...(saved || {}),
    }
  } catch {
    return defaultProfile
  }
}

export default function Layout() {
  const [profileOpen, setProfileOpen] = useState(false)
  const [noticeOpen, setNoticeOpen] = useState(false)

  const [profile, setProfile] = useState(getSavedProfile)
const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('trackline-notifications') || '[]'
      )
    } catch {
      return []
    }
  })

  // Theme: use saved preference or system preference initially.
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('trackline-theme')

    if (savedTheme !== null) {
      return savedTheme === 'dark'
    }

    return window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
  })

  const location = useLocation()
  const navigate = useNavigate()

  
useEffect(() => {
  const updateProfile = () => {
    setProfile(getSavedProfile());
  };

  const handleStorage = (event) => {
    if (event.key === "trackline-profile") {
      setProfile(getSavedProfile());
    }
  };

  window.addEventListener(
    "trackline:profile-updated",
    updateProfile
  );

  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(
      "trackline:profile-updated",
      updateProfile
    );

    window.removeEventListener("storage", handleStorage);
  };
}, []);


  // Apply theme and save the user's selection.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)

    localStorage.setItem(
      'trackline-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  // Follow system theme changes only when no preference was saved.
  // Since the initial effect saves a theme, this listener is intentionally
  // omitted. The initial system preference is still respected.

  // Notifications.
  useEffect(() => {
    const onNotification = (event) => {
      const item = {
        id: `${Date.now()}-${Math.random()}`,
        createdAt: new Date().toISOString(),
        ...event.detail,
      }

      setNotifications((current) => {
        const next = [item, ...current].slice(0, 20)

        localStorage.setItem(
          'trackline-notifications',
          JSON.stringify(next)
        )

        return next
      })
    }

    const onStorage = (event) => {
      if (event.key === 'trackline-notifications') {
        try {
          setNotifications(
            JSON.parse(event.newValue || '[]')
          )
        } catch {
          setNotifications([])
        }
      }
    }

    window.addEventListener(
      'trackline:notification',
      onNotification
    )

    window.addEventListener('storage', onStorage)

    return () => {
      window.removeEventListener(
        'trackline:notification',
        onNotification
      )

      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // Close dropdowns with Escape.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileOpen(false)
        setNoticeOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const pageName =
    location.pathname === '/'
      ? 'Overview'
      : location.pathname.startsWith('/activity')
        ? 'Activity'
        : location.pathname.startsWith('/automations')
          ? 'Automations'
            : location.pathname.startsWith('/profile')
              ? 'My profile'
              : 'Issues'

  const profileInitial =
    profile.name?.trim()?.charAt(0).toUpperCase() || 'U'

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-ink">
{mobileMenuOpen && (
  <button
    type="button"
    aria-label="Close navigation menu"
    onClick={() => setMobileMenuOpen(false)}
    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
  />
)}
      {/* Sidebar */}
<aside
  className={`fixed inset-y-0 left-0 z-40 w-[248px] flex-col border-r border-slate-200/80 bg-white px-5 py-6 shadow-xl transition-transform duration-200 dark:border-slate-700 dark:bg-slate-900 ${
    mobileMenuOpen ? 'flex translate-x-0' : 'hidden -translate-x-full'
  } lg:flex lg:translate-x-0`}
> 
<div className="mb-5 flex items-center justify-end lg:hidden">
  <button
    type="button"
    aria-label="Close sidebar"
    onClick={() => setMobileMenuOpen(false)}
    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
  >
    <X size={20} />
  </button>
</div>
  {/* Logo */}
        <Link to="/" className="flex items-center gap-3 px-1">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-indigo-200">
            <SquareKanban size={19} />
          </div>

          <div>
            <p className="text-[17px] font-bold tracking-tight text-slate-600">
              TrackLine
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">
              Workspace
            </p>
          </div>
        </Link>


        {/* Main navigation */}
        <p className="mb-3 mt-9 px-2 text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">
          Workspace
        </p>

        <nav aria-label="Main navigation" className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition ${
                  isActive
                    ? 'bg-indigo-50 text-brand'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Workspace links */}
        <p className="mb-3 mt-9 px-2 text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">
          Your workspace
        </p>

        <nav className="space-y-1">
          <NavLink
            to="/activity"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium ${
                isActive
                  ? 'bg-indigo-50 text-brand'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            <Activity size={17} />
            Activity
          </NavLink>

          <NavLink
            to="/automations"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium ${
                isActive
                  ? 'bg-indigo-50 text-brand'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            <Zap size={17} />
            Automations
          </NavLink>
           <NavLink
            to="/workspace"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium ${
                isActive
                  ? 'bg-indigo-50 text-brand'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`
            }
            onClick={() => setMobileMenuOpen(false)}
          >
            <User size={17} />
            User Management
          </NavLink>
        </nav>

        {/* Dark mode */}
        <div className="mt-auto rounded-xl bg-[#f4f2ff] p-4 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {darkMode ? (
                <Moon size={17} className="text-brand" />
              ) : (
                <Sun size={17} className="text-brand" />
              )}

              <p className="text-xs font-bold text-slate-800 dark:text-white">
                {darkMode ? 'Dark Mode' : 'Light Mode'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((previous) => !previous)}
              role="switch"
              aria-checked={darkMode}
              aria-label="Toggle dark mode"
              className={`relative h-6 w-11 rounded-full transition-colors ${
                darkMode ? 'bg-brand' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

         
        </div>

        {/* Dynamic sidebar profile */}
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="mt-5 flex w-full items-center gap-3 border-t border-slate-100 pt-5 text-left hover:opacity-80"
        >
          <div className="grid h-8 w-8 place-items-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-800">
            {profileInitial}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-600">
              {profile.name}
            </p>

            <p className="truncate text-[10px] text-slate-400">
              {profile.role}
            </p>
          </div>

          <Settings2 size={16} className="text-slate-400" />
        </button>
      </aside>

      {/* Main content */}
      <div className="lg:pl-[248px]">

        {/* Header */}
     <header className="sticky top-0 z-20 flex h-[68px] min-w-0 items-center justify-between border-b border-slate-200/80 bg-white/90 px-3 backdrop-blur sm:px-5 md:px-8 dark:border-slate-700 dark:bg-slate-900/90">
          <button
  type="button"
  aria-label="Open navigation menu"
  aria-expanded={mobileMenuOpen}
  onClick={() => setMobileMenuOpen(true)}
  className="shrink-0 rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
>
  <Menu size={21} />
</button>
         <div className="flex min-w-0 flex-1 items-center gap-2 truncate text-xs text-slate-400 lg:flex-none">
            <Link to="/" className="font-medium hover:text-brand">
              Workspace
            </Link>

            <span>/</span>

            <span className="font-bold text-neutral-950">
              {pageName}
            </span>
          </div>

          <div className="flex items-center gap-2">

           

            {/* Notifications */}
            <div className="relative shrink-0">
              <button
                aria-label="Notifications"
                aria-expanded={noticeOpen}
                onClick={() => {
                  setNoticeOpen((value) => !value)
                  setProfileOpen(false)
                }}
                className="relative rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <Bell size={18} />

                {notifications.length > 0 && (
                  <span
                    aria-label={`${notifications.length} notifications`}
                    className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white"
                  >
                    {notifications.length}
                  </span>
                )}
              </button>

              {noticeOpen && (
                <div
                  role="region"
                  aria-label="Notifications"
                  aria-live="polite"
                  className="absolute right-0 top-11 z-30 max-h-[min(70vh,420px)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-800">
                      Notifications
                    </p>

                    <button
                      onClick={() => {
                        setNotifications([])
                        localStorage.removeItem('trackline-notifications')
                      }}
                      className="text-[10px] font-semibold text-brand"
                    >
                      Clear all
                    </button>
                  </div>

                  {notifications.length ? (
                    <ul className="mt-3 space-y-3">
                      {notifications.map((item) => (
                        <li
                          key={item.id}
                          className="border-t border-slate-100 pt-3"
                        >
                          <p className="break-words text-xs font-semibold text-slate-800">
                            {item.title}
                          </p>

                          <p className="mt-1 break-words text-xs leading-5 text-slate-500">
                            {item.message}
                          </p>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {new Date(item.createdAt).toLocaleString()}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      You’re all caught up. New issue updates will appear here.
                    </p>
                  )}

                  <button
                    onClick={() => setNoticeOpen(false)}
                    className="mt-3 text-xs font-semibold text-brand"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>

            <div className="ml-2 h-7 w-px bg-slate-200" />

            {/* Dynamic profile dropdown */}
            <div className="relative shrink-0">
              <button
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen((value) => !value)
                  setNoticeOpen(false)
                }}
                className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-100"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-800">
                  {profileInitial}
                </span>

                <ChevronDown size={14} className="text-slate-400" />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  aria-label="Profile menu"
                  className="absolute right-0 top-11 z-30 w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
                >
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-xs font-semibold text-slate-800">
                      {profile.name}
                    </p>

                    <p className="text-[10px] text-slate-400">
                      {profile.role}
                    </p>
                  </div>

                  <Link
                    onClick={() => setProfileOpen(false)}
                    to="/profile"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                  >
                    <UserRound size={14} />
                    My profile
                  </Link>

                 

                  <button
                    onClick={() => {
                      setProfileOpen(false)
                      navigate('/')
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                  >
                    <LogOut size={14} />
                    Back to overview
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full min-w-0 max-w-[1440px] overflow-x-hidden px-3 py-5 sm:px-5 md:px-8 md:py-9"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
