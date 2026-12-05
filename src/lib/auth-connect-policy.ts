/** Allow only the configured HTTPS backend, not every Cloud tenant. */
export function authConnectSources(backendUrl: string | undefined): string[] {
  if (!backendUrl) return []
  try {
    const url = new URL(backendUrl)
    if (url.protocol !== 'https:' || url.username || url.password) return []
    return [url.origin, `wss://${url.host}`]
  } catch {
    return []
  }
}