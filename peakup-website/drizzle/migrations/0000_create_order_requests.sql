CREATE TABLE public.order_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
  phone text NOT NULL CHECK (phone ~ '^\+?[0-9]{7,15}$'),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 50),
  area text NOT NULL CHECK (char_length(area) BETWEEN 2 AND 120),
  note text CHECK (note IS NULL OR char_length(note) <= 500),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'done', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX order_requests_created_at_idx ON public.order_requests (created_at DESC);

GRANT INSERT ON public.order_requests TO anon, authenticated;
GRANT ALL ON public.order_requests TO service_role;

ALTER TABLE public.order_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send an order request"
ON public.order_requests FOR INSERT TO anon, authenticated
WITH CHECK (status = 'new');