import { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from '@/components/BTTApp';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, X, Camera } from 'lucide-react';

interface GalleryItem {
  id: string;
  image_url: string;
  title: string;
  description: string | null;
  uploaded_at: string;
  display_order: number;
}

const PAGE_SIZE = 20;

const GalleryPage = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const fetchItems = useCallback(async (pageNum: number, append = false) => {
    if (pageNum > 0) setLoadingMore(true);
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('display_order', { ascending: true })
      .order('uploaded_at', { ascending: false })
      .range(pageNum * PAGE_SIZE, (pageNum + 1) * PAGE_SIZE - 1);

    if (!error && data) {
      setItems(prev => append ? [...prev, ...data] : data);
      setHasMore(data.length === PAGE_SIZE);
    }
    setLoading(false);
    setLoadingMore(false);
  }, []);

  useEffect(() => {
    fetchItems(0);

    // Real-time subscription
    const channel = supabase
      .channel('gallery-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'gallery_items' }, () => {
        // Refetch all loaded items on any change
        fetchItems(0);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [fetchItems]);

  // Infinite scroll sentinel
  const lastRef = useCallback((node: HTMLDivElement | null) => {
    if (loadingMore) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchItems(nextPage, true);
      }
    });
    if (node) observer.current.observe(node);
  }, [loadingMore, hasMore, page, fetchItems]);

  const navigateLightbox = (dir: number) => {
    if (lightbox === null) return;
    const next = lightbox + dir;
    if (next >= 0 && next < items.length) setLightbox(next);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, items.length]);

  return (
    <Layout>
      <section className="min-h-screen" style={{ padding: '120px 20px 80px' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#e8b931' }}>
              Our Moments
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--fg)' }}>
              Gallery
            </h1>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--mu)' }}>
              Snapshots from the ground — moments of hope, transformation, and community in Korogocho.
            </p>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2" style={{ borderColor: '#e8b931' }} />
            </div>
          )}

          {/* Empty state */}
          {!loading && items.length === 0 && (
            <div className="text-center py-20">
              <Camera className="mx-auto mb-4 opacity-30" size={64} style={{ color: 'var(--mu)' }} />
              <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--fg)' }}>No photos yet</h2>
              <p style={{ color: 'var(--mu)' }}>Check back soon — we'll be sharing moments from Korogocho!</p>
            </div>
          )}

          {/* Masonry Grid */}
          {!loading && items.length > 0 && (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  ref={idx === items.length - 1 ? lastRef : undefined}
                  className="break-inside-avoid cursor-pointer group"
                  onClick={() => setLightbox(idx)}
                >
                  <div className="rounded-xl overflow-hidden shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:scale-[1.02]"
                    style={{ background: 'var(--card, #fff)' }}>
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        style={{ minHeight: 200 }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--fg)' }}>{item.title}</h3>
                      <p className="text-xs" style={{ color: 'var(--mu)' }}>
                        {new Date(item.uploaded_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Loading more indicator */}
          {loadingMore && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: '#e8b931' }} />
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={lightbox !== null} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 border-none bg-black/95 overflow-hidden"
          style={{ width: 'auto' }}>
          {lightbox !== null && items[lightbox] && (
            <div className="relative flex flex-col items-center justify-center min-h-[50vh]">
              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 z-50 text-white/70 hover:text-white transition-colors"
              >
                <X size={28} />
              </button>

              {/* Navigation arrows */}
              {lightbox > 0 && (
                <button
                  onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white/70 hover:text-white bg-black/40 rounded-full p-2 transition-colors"
                >
                  <ChevronLeft size={32} />
                </button>
              )}
              {lightbox < items.length - 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white/70 hover:text-white bg-black/40 rounded-full p-2 transition-colors"
                >
                  <ChevronRight size={32} />
                </button>
              )}

              {/* Image */}
              <img
                src={items[lightbox].image_url}
                alt={items[lightbox].title}
                className="max-h-[80vh] max-w-full object-contain"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12">
                <h3 className="text-white text-lg font-semibold">{items[lightbox].title}</h3>
                {items[lightbox].description && (
                  <p className="text-white/70 text-sm mt-1">{items[lightbox].description}</p>
                )}
                <p className="text-white/50 text-xs mt-1">
                  {new Date(items[lightbox].uploaded_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default GalleryPage;
