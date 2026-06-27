-- Caniclar Mogging — initial schema
-- Tables are prefixed with the app id to avoid collisions in the shared database.

-- ===== Conseils =====
CREATE TABLE IF NOT EXISTS public.app_6e866cea_conseils (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_6e866cea_conseils TO anon, authenticated;

ALTER TABLE public.app_6e866cea_conseils ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS app_6e866cea_conseils_all ON public.app_6e866cea_conseils;
CREATE POLICY app_6e866cea_conseils_all
  ON public.app_6e866cea_conseils
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- ===== Articles =====
CREATE TABLE IF NOT EXISTS public.app_6e866cea_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  price numeric NOT NULL,
  category text,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_6e866cea_articles TO anon, authenticated;

ALTER TABLE public.app_6e866cea_articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS app_6e866cea_articles_all ON public.app_6e866cea_articles;
CREATE POLICY app_6e866cea_articles_all
  ON public.app_6e866cea_articles
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);
