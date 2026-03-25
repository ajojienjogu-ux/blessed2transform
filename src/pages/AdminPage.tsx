import { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from '@/components/BTTApp';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Upload, Trash2, Edit, GripVertical, LogOut, Lock, Image } from 'lucide-react';

/* ── Admin password — change this or move to env var ── */
const ADMIN_PASSWORD = 'btt2024admin';

interface GalleryItem {
  id: string;
  image_url: string;
  title: string;
  description: string | null;
  uploaded_at: string;
  display_order: number;
}

const AdminPage = () => {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Upload form
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  // Edit dialog
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  // Delete dialog
  const [deleting, setDeleting] = useState<GalleryItem | null>(null);

  // Drag state
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  // Check session
  useEffect(() => {
    const stored = sessionStorage.getItem('btt-admin');
    if (stored === 'true') setAuthed(true);
  }, []);

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      sessionStorage.setItem('btt-admin', 'true');
    } else {
      toast({ title: 'Incorrect password', variant: 'destructive' });
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    sessionStorage.removeItem('btt-admin');
  };

  const fetchItems = useCallback(async () => {
    const { data } = await supabase
      .from('gallery_items')
      .select('*')
      .order('display_order', { ascending: true })
      .order('uploaded_at', { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authed) fetchItems();
  }, [authed, fetchItems]);

  /* ── Upload ── */
  const handleUpload = async () => {
    if (!uploadFiles.length || !uploadTitle.trim()) {
      toast({ title: 'Please add an image and title', variant: 'destructive' });
      return;
    }

    setUploading(true);
    try {
      for (const file of uploadFiles) {
        const ext = file.name.split('.').pop();
        const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadErr } = await supabase.storage
          .from('gallery')
          .upload(path, file, { contentType: file.type });

        if (uploadErr) throw uploadErr;

        const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(path);

        const maxOrder = items.length > 0 ? Math.max(...items.map(i => i.display_order)) + 1 : 0;

        const { error: insertErr } = await supabase.from('gallery_items').insert({
          image_url: urlData.publicUrl,
          title: uploadTitle.trim(),
          description: uploadDesc.trim() || null,
          display_order: maxOrder,
        });

        if (insertErr) throw insertErr;
      }

      toast({ title: `${uploadFiles.length} image(s) uploaded!` });
      setUploadFiles([]);
      setUploadTitle('');
      setUploadDesc('');
      if (fileRef.current) fileRef.current.value = '';
      fetchItems();
    } catch (err: any) {
      toast({ title: 'Upload failed', description: err.message, variant: 'destructive' });
    }
    setUploading(false);
  };

  /* ── Edit ── */
  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setEditTitle(item.title);
    setEditDesc(item.description || '');
  };

  const saveEdit = async () => {
    if (!editing) return;
    const { error } = await supabase.from('gallery_items').update({
      title: editTitle.trim(),
      description: editDesc.trim() || null,
    }).eq('id', editing.id);

    if (error) {
      toast({ title: 'Update failed', variant: 'destructive' });
    } else {
      toast({ title: 'Updated!' });
      setEditing(null);
      fetchItems();
    }
  };

  /* ── Delete ── */
  const confirmDelete = async () => {
    if (!deleting) return;
    // Extract storage path from URL
    const urlParts = deleting.image_url.split('/gallery/');
    if (urlParts[1]) {
      await supabase.storage.from('gallery').remove([urlParts[1]]);
    }

    const { error } = await supabase.from('gallery_items').delete().eq('id', deleting.id);
    if (error) {
      toast({ title: 'Delete failed', variant: 'destructive' });
    } else {
      toast({ title: 'Deleted!' });
      setDeleting(null);
      fetchItems();
    }
  };

  /* ── Drag & Drop Reorder ── */
  const handleDragStart = (idx: number) => setDragIdx(idx);

  const handleDrop = async (dropIdx: number) => {
    if (dragIdx === null || dragIdx === dropIdx) return;
    const reordered = [...items];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(dropIdx, 0, moved);

    setItems(reordered);
    setDragIdx(null);

    // Update display_order for all items
    for (let i = 0; i < reordered.length; i++) {
      await supabase.from('gallery_items').update({ display_order: i }).eq('id', reordered[i].id);
    }
    toast({ title: 'Order updated!' });
  };

  /* ── File drop zone ── */
  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length) setUploadFiles(files);
  };

  /* ── Login screen ── */
  if (!authed) {
    return (
      <Layout>
        <section className="min-h-screen flex items-center justify-center" style={{ padding: '120px 20px 80px' }}>
          <div className="w-full max-w-sm rounded-2xl p-8 shadow-lg" style={{ background: 'var(--card, #fff)', border: '1px solid var(--border, #eee)' }}>
            <div className="text-center mb-6">
              <Lock className="mx-auto mb-3" size={40} style={{ color: '#e8b931' }} />
              <h1 className="text-2xl font-bold" style={{ color: 'var(--fg)' }}>Admin Access</h1>
              <p className="text-sm mt-1" style={{ color: 'var(--mu)' }}>Enter password to manage the gallery</p>
            </div>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="mb-4"
            />
            <Button onClick={handleLogin} className="w-full" style={{ background: '#e8b931', color: '#1a1a2e' }}>
              Sign In
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="min-h-screen" style={{ padding: '120px 20px 80px' }}>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold" style={{ color: 'var(--fg)' }}>Gallery Admin</h1>
              <p className="text-sm" style={{ color: 'var(--mu)' }}>Upload, edit, reorder, and delete images</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut size={16} /> Logout
            </Button>
          </div>

          {/* Upload Area */}
          <div
            className="rounded-xl border-2 border-dashed p-8 mb-8 transition-colors"
            style={{ borderColor: 'var(--border, #ddd)', background: 'var(--card, #fff)' }}
            onDragOver={e => e.preventDefault()}
            onDrop={handleFileDrop}
          >
            <div className="text-center mb-4">
              <Upload className="mx-auto mb-2" size={32} style={{ color: '#e8b931' }} />
              <p className="font-medium" style={{ color: 'var(--fg)' }}>Drop images here or click to browse</p>
              <p className="text-xs" style={{ color: 'var(--mu)' }}>JPEG, PNG, WebP, GIF — max 5 MB</p>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              className="hidden"
              onChange={e => setUploadFiles(Array.from(e.target.files || []))}
            />
            <div className="flex justify-center mb-4">
              <Button variant="outline" onClick={() => fileRef.current?.click()}>
                Choose Files
              </Button>
            </div>

            {uploadFiles.length > 0 && (
              <p className="text-center text-sm mb-4" style={{ color: 'var(--fg)' }}>
                {uploadFiles.length} file(s) selected: {uploadFiles.map(f => f.name).join(', ')}
              </p>
            )}

            <div className="grid gap-3 max-w-md mx-auto">
              <Input
                placeholder="Title (required)"
                value={uploadTitle}
                onChange={e => setUploadTitle(e.target.value)}
              />
              <Textarea
                placeholder="Description (optional)"
                value={uploadDesc}
                onChange={e => setUploadDesc(e.target.value)}
                rows={2}
              />
              <Button
                onClick={handleUpload}
                disabled={uploading || !uploadFiles.length || !uploadTitle.trim()}
                className="w-full"
                style={{ background: '#e8b931', color: '#1a1a2e' }}
              >
                {uploading ? 'Uploading…' : 'Upload'}
              </Button>
            </div>
          </div>

          {/* Gallery Items Grid */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: '#e8b931' }} />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <Image className="mx-auto mb-3 opacity-30" size={48} style={{ color: 'var(--mu)' }} />
              <p style={{ color: 'var(--mu)' }}>No images yet. Upload your first one above!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => handleDragStart(idx)}
                  onDragOver={e => e.preventDefault()}
                  onDrop={() => handleDrop(idx)}
                  className="rounded-xl overflow-hidden shadow-sm border group relative"
                  style={{ background: 'var(--card, #fff)', borderColor: 'var(--border, #eee)' }}
                >
                  <img src={item.image_url} alt={item.title} className="w-full h-32 object-cover" />
                  <div className="p-2">
                    <p className="text-xs font-medium truncate" style={{ color: 'var(--fg)' }}>{item.title}</p>
                  </div>
                  {/* Overlay controls */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button onClick={() => openEdit(item)} className="bg-white/20 hover:bg-white/40 text-white rounded-full p-2 transition-colors">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => setDeleting(item)} className="bg-red-500/60 hover:bg-red-500/80 text-white rounded-full p-2 transition-colors">
                      <Trash2 size={16} />
                    </button>
                    <div className="bg-white/20 text-white rounded-full p-2 cursor-grab">
                      <GripVertical size={16} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Edit Dialog */}
      <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Image</DialogTitle>
            <DialogDescription>Update the title and description for this image.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4">
            <Input placeholder="Title" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
            <Textarea placeholder="Description" value={editDesc} onChange={e => setEditDesc(e.target.value)} rows={3} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={saveEdit} style={{ background: '#e8b931', color: '#1a1a2e' }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleting} onOpenChange={() => setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Image</DialogTitle>
            <DialogDescription>Are you sure you want to delete "{deleting?.title}"? This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default AdminPage;
