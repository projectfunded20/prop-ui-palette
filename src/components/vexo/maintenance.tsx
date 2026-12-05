import {Construction} from 'lucide-react'

// Single switch for the site-wide maintenance notice. Flip MAINTENANCE_MODE to
// false to hide the notice everywhere at once; nothing else needs editing.
export const MAINTENANCE_MODE = false

export const MAINTENANCE_MESSAGE =
  'Scheduled maintenance in progress. Some services may be briefly unavailable.'

export function MaintenanceBanner() {
  if (!MAINTENANCE_MODE) return null
  return (
    <div
      role="status"
      className="border-b border-warning/25 bg-warning/10 px-4 py-2 text-center text-xs font-semibold text-warning"
    >
      <span className="inline-flex items-center justify-center gap-2">
        <Construction size={14} aria-hidden />
        {MAINTENANCE_MESSAGE}
      </span>
    </div>
  )
}
