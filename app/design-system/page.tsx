import type { Metadata } from 'next'
import { DesignSystemShowcase } from '@/sections/design-system-showcase'

export const metadata: Metadata = {
  title: 'Design System — Stage 1.2',
  description: 'KozumiHub UI component library and design token showcase.',
}

export default function DesignSystemPage() {
  return <DesignSystemShowcase />
}
