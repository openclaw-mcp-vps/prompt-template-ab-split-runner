import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptSplit — A/B Test AI Prompts with Statistical Significance',
  description: 'Run controlled A/B tests on prompt variations, track performance metrics, and get statistical significance reports. Built for AI product teams and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="39a64575-c0a8-41be-8f9d-04be9f0383be"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
