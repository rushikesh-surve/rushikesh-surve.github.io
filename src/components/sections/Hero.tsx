import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import type { Profile } from '../../data/types'

export interface HeroProps {
    profile: Profile
}

/**
 * Top CV intro section rendering identity, role summary, email CTA, and
 * external developer profile links from typed `Profile` data.
 */
export function Hero({ profile }: HeroProps) {
    return (
        <section className="border-b border-border pb-14 pt-6">
            <p className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profile.location}</span>
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {profile.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
                {profile.role.includes('(') ? (
                    <>
                        {profile.role.slice(0, profile.role.indexOf('('))}
                        <span className="whitespace-nowrap">
                            {profile.role.slice(profile.role.indexOf('('))}
                        </span>
                    </>
                ) : (
                    profile.role
                )}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{profile.email}</span>
                </a>

                {profile.links.map((link) => (
                    <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
                    >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                ))}
            </div>
        </section>
    )
}
