import { Layout } from '@/components/BTTApp';

const GalleryPage = () => (
  <Layout>
    <section style={{ padding: '120px 20px 80px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>📸</div>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12, color: 'var(--fg)' }}>Gallery</h1>
      <p style={{ fontSize: 16, color: 'var(--mu)', maxWidth: 500 }}>
        Photos coming soon — check back for regular updates from Korogocho!
      </p>
    </section>
  </Layout>
);

export default GalleryPage;
