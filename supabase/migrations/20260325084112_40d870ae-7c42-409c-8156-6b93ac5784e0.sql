
-- Create gallery_items table
CREATE TABLE public.gallery_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  display_order INTEGER NOT NULL DEFAULT 0
);

-- Enable RLS
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can view gallery items"
  ON public.gallery_items
  FOR SELECT
  USING (true);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.gallery_items;

-- Create storage bucket for gallery images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'gallery',
  'gallery',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
);

-- Storage policies: anyone can view
CREATE POLICY "Anyone can view gallery images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'gallery');

-- Storage policies: authenticated users can upload
CREATE POLICY "Authenticated users can upload gallery images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'gallery');

-- Storage policies: authenticated users can delete
CREATE POLICY "Authenticated users can delete gallery images"
  ON storage.objects
  FOR DELETE
  USING (bucket_id = 'gallery');
