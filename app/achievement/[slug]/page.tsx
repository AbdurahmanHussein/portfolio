import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ACHIEVEMENTS } from '../../data';

export function generateStaticParams() {
    return ACHIEVEMENTS.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    return params.then(({ slug }) => {
        const achievement = ACHIEVEMENTS.find((a) => a.slug === slug);
        if (!achievement) return { title: 'Achievement Not Found' };
        return {
            title: `${achievement.title} — Abdurahman Hussein`,
            description: achievement.subtitle,
        };
    });
}

export default async function AchievementPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const achievement = ACHIEVEMENTS.find((a) => a.slug === slug);
    if (!achievement) notFound();

    return (
        <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
            {/* Back nav */}
            <nav className="fixed top-0 w-full z-50 bg-[var(--color-background)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
                <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center">
                    <Link
                        href="/#about"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to About
                    </Link>
                </div>
            </nav>

            <div className="pt-28 pb-20 px-6 lg:px-10">
                <div className="max-w-[800px] mx-auto">
                    {/* Icon + Title */}
                    <div className="mb-12">
                        <div className="text-6xl mb-6">{achievement.icon}</div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
                            Achievement
                        </p>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
                            {achievement.title}
                        </h1>
                        <p className="text-lg text-[var(--color-muted)]">{achievement.subtitle}</p>
                    </div>

                    {/* Description */}
                    <div className="bg-[var(--color-card-bg)] rounded-2xl p-8 border border-[var(--color-border)] mb-8">
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">
                            About
                        </h2>
                        <p className="text-lg leading-relaxed text-[var(--color-foreground)]/80">
                            {achievement.description}
                        </p>
                    </div>

                    {/* External link */}
                    {achievement.externalUrl !== '#' && (
                        <a
                            href={achievement.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-white rounded-full font-medium hover:opacity-90 transition-opacity"
                        >
                            {achievement.certLabel}
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    )}
                </div>
            </div>
        </main>
    );
}
