DROP POLICY IF EXISTS "Authenticated users can read gpt_ads_config" ON public.gpt_ads_config;
DROP POLICY IF EXISTS "Public can read gpt_ads_config" ON public.gpt_ads_config;
CREATE OR REPLACE FUNCTION public.get_public_gpt_ads_config()
RETURNS TABLE (pixel_id text, config_code text, whatsapp_number text, status public.gpt_ads_status, whatsapp_contact_enabled boolean, lead_form_submitted_enabled boolean, budget_requested_enabled boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT CASE WHEN c.status = 'active' THEN c.pixel_id ELSE NULL END,
         CASE WHEN c.status = 'active' THEN c.config_code ELSE NULL END,
         c.whatsapp_number, c.status, c.whatsapp_contact_enabled,
         c.lead_form_submitted_enabled, c.budget_requested_enabled
  FROM public.gpt_ads_config c
  ORDER BY c.updated_at DESC NULLS LAST, c.id
  LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.get_public_gpt_ads_config() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_gpt_ads_config() TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.get_public_gpt_ads_config() IS 'Public pixel projection only: excludes administrative metadata and masks inactive pixel code.';