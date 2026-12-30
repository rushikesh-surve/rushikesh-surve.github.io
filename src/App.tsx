import { Moon, Sun } from 'lucide-react'
import { education } from './data/education'
import { experience } from './data/experience'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { skills } from './data/skills'
import { useTheme } from './hooks/useTheme'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

/**
 * Root single-page CV shell: skip link, sticky navigation header with theme
 * toggle, main content sections, and minimal footer.
 */
function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6">
          <a
            href="#top"
            className="shrink-0 text-sm font-semibold tracking-tight text-foreground"
          >
            {profile.name}
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-5 text-sm text-muted-foreground"
          >
            <a
              href="#experience"
              className="hidden transition-colors hover:text-foreground sm:inline"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="hidden transition-colors hover:text-foreground sm:inline"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hidden transition-colors hover:text-foreground sm:inline"
            >
              Skills
            </a>
            <a
              href="#education"
              className="hidden transition-colors hover:text-foreground sm:inline"
            >
              Education
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </nav>
        </div>

        <nav
          aria-label="Mobile sections"
          className="flex items-center gap-5 overflow-x-auto border-t border-border px-6 py-2 text-xs text-muted-foreground sm:hidden"
        >
          <a href="#experience" className="shrink-0 transition-colors hover:text-foreground">
            Experience
          </a>
          <a href="#projects" className="shrink-0 transition-colors hover:text-foreground">
            Projects
          </a>
          <a href="#skills" className="shrink-0 transition-colors hover:text-foreground">
            Skills
          </a>
          <a href="#education" className="shrink-0 transition-colors hover:text-foreground">
            Education
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-6 py-12">
        <Hero profile={profile} />
        <Experience items={experience} />
        <Projects items={projects} />
        <Skills groups={skills} />
        <Education items={education} />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            {profile.name} · {profile.location}
          </p>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
