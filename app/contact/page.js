import Contact from '../../components/Contact';

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Rofiqul Islam Rimon — available for freelance and full-time WordPress plugin, PHP backend and integration work.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return <Contact isPage />;
}
