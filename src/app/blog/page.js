import BlogShell from '@/components/blog-page/BlogShell.jsx';

export const metadata = {
  title: 'Blog | Dinero Sweeps',
  description: 'News, Guides & Updates. Tips, news, and guides to help you get the most out of Dinero.',
  openGraph: { title: 'Blog | Dinero Sweeps' },
  twitter: { title: 'Blog | Dinero Sweeps' },
};

export default function BlogPage() {
  return <BlogShell />;
}
