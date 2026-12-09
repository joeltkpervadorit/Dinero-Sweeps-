// Plain night background while a page streams in. The branded loader is only for the landing page and the
// bottom bar's Platforms · Wallet · Games (see components/site/loader/RouteLoader.jsx).
export default function Loading() {
  return <div style={{ minHeight: '100vh', background: '#0d0820' }} />;
}
