import type { UpcomingProject } from './types'

// "Primavera 2027" style label wins over the date; otherwise "Marzo 2027".
export function formatRelease(project: UpcomingProject): string {
  if (project.releaseLabel) return project.releaseLabel
  if (project.releaseDate) {
    const label = new Date(project.releaseDate).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })
    return label.charAt(0).toUpperCase() + label.slice(1)
  }
  return 'Prossimamente'
}

// Soonest first; projects without a date go last, newest-created first.
export function sortUpcoming(projects: UpcomingProject[]): UpcomingProject[] {
  return [...projects].sort((a, b) => {
    if (a.releaseDate && b.releaseDate) return new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime()
    if (a.releaseDate) return -1
    if (b.releaseDate) return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}
