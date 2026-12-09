import About from '../../components/About';

export const metadata = {
  title: 'About',
  description:
    'Rofiqul Islam Rimon — WordPress plugin developer, backend PHP engineer and integration specialist based in Jhenaidah, Bangladesh.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return <About isPage />;
}
