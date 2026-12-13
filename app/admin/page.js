import AdminDashboard from '../../components/AdminDashboard';

export const metadata = {
  title: 'Admin',
  description: 'Private portfolio administration.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
