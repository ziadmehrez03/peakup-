DROP POLICY IF EXISTS "Anyone can send an order request" ON public.order_requests;
REVOKE INSERT ON public.order_requests FROM anon, authenticated;
COMMENT ON TABLE public.order_requests IS 'DEPRECATED: orders are taken on WhatsApp only; the site no longer writes here.';