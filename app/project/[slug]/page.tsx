import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '../../data';

export function generateStaticParams() {
    return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    // We need to handle this synchronously for static generation
    return params.then(({ slug }) => {
        const project = PROJECTS.find((p) => p.slug === slug);
        if (!project) return { title: 'Project Not Found' };
        return {
            title: `${project.title} — Abdurahman Hussein`,
            description: project.desc,
        };
    });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) notFound();

    return (
        <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
            {/* Back nav */}
            <nav className="fixed top-0 w-full z-50 bg-[var(--color-background)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
                <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center">
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Projects
                    </Link>
                </div>
            </nav>

            <div className="pt-28 pb-20 px-6 lg:px-10">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="mb-12">
                        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
                            Project
                        </p>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
                            {project.title}
                        </h1>
                        <p className="text-lg text-[var(--color-muted)]">{project.subtitle}</p>
                    </div>

                    {/* Hero image */}
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--color-border)] mb-12 shadow-lg">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Content grid */}
                    <div className="grid md:grid-cols-[1fr_300px] gap-12">
                        {/* Description */}
                        <div>
                            <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">
                                About This Project
                            </h2>
                            <p className="text-lg leading-relaxed text-[var(--color-foreground)]/80">
                                {project.fullDescription}
                            </p>
                        </div>

                        {/* Sidebar */}
                        <div>
                            <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">
                                Tech Stack
                            </h2>
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 text-xs font-medium rounded-full bg-[var(--color-card-bg)] border border-[var(--color-border)] text-[var(--color-foreground)]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-white rounded-full font-medium hover:opacity-90 transition-opacity"
                                >
                                    Visit Live Site
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
