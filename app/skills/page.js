import Skills from '../../components/Skills';

export const metadata = {
  title: 'Skills',
  description:
    'PHP, JavaScript, MySQL, WordPress plugin architecture, REST APIs, WPCS, OAuth2 and webhook automation.',
  alternates: { canonical: '/skills/' },
};

export default function SkillsPage() {
  return <Skills isPage />;
}
