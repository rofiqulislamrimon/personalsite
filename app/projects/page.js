import Projects from '../../components/Projects';

export const metadata = {
  title: 'Projects & Contributions',
  description:
    'Explore my work across Kodezen products, independent WordPress and Android projects, collaborative development, and open-source software.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return <Projects isPage />;
}
