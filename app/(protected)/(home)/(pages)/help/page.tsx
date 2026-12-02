import type { Metadata } from 'next'
import HelpView from '@/app/(protected)/(home)/components/HelpView'
import { getT } from '@/app/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getT())('metadata.help') }
}

/** The help page (/help): a cheat sheet of the keywords, statuses, damage and rules of the game. */
export default function HelpPage() {
  return <HelpView />
}
