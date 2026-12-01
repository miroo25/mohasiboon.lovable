ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT true;
DROP POLICY IF EXISTS "Anyone reads site text" ON public.site_content;
CREATE POLICY "Anyone reads public site text" ON public.site_content FOR SELECT TO anon, authenticated
USING (is_public OR (select public.is_staff((select auth.uid()))));