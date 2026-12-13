'use client'

import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

// Query strings and fragments can contain reset tokens or user input.
function stripQueryAndHash<T extends { url: string }>(event: T): T {
  const url = new URL(event.url, window.location.origin)
  return { ...event, url: url.origin + url.pathname }
}

export function AnalyticsMetrics(): React.ReactElement {
  return (
    <>
      <Analytics beforeSend={stripQueryAndHash} />
      <SpeedInsights beforeSend={stripQueryAndHash} />
    </>
  )
}
