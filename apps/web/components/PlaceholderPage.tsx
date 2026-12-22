import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  phase: string;
  description: string;
}

export function PlaceholderPage({ title, phase, description }: PlaceholderPageProps) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-card">
        <span className="placeholder-badge">{phase}</span>
        <h1 className="placeholder-title">{title}</h1>
        <p className="placeholder-desc">{description}</p>
        <Link href="/" className="btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Về bảng tin video</span>
        </Link>
      </div>
    </section>
  );
}
