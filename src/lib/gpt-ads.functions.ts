import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseClientWithToken, getValidatedAdminSession } from "@/lib/admin-auth";

const gptAdsConfigSchema = z.object({
  id: z.string().uuid().optional(),
  pixel_id: z.string().nullable(),
  config_code: z.string().nullable(),
  whatsapp_number: z.string().nullable(),
  status: z.enum(['active', 'inactive']),
  whatsapp_contact_enabled: z.boolean(),
  lead_form_submitted_enabled: z.boolean(),
  budget_requested_enabled: z.boolean(),
});

export const getGPTAdsConfig = createServerFn({ method: "GET" })
  .handler(async () => {
    const { getSupabasePublicClient } = await import("@/lib/admin-auth.server");
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    setResponseHeader("Cache-Control", "private, no-store");
    const session = await getValidatedAdminSession();
    const supabase = session
      ? getSupabaseClientWithToken(session.session.access_token)
      : getSupabasePublicClient();
    // The full record stays behind admin RLS; public callers get only pixel fields.
    const query = session
      ? supabase.from('gpt_ads_config').select('*')
      : supabase.rpc('get_public_gpt_ads_config');
    const { data, error } = await query.maybeSingle();

    if (error) {
      console.error('Error fetching GPT Ads config:', error);
      return null;
    }

    if (!data) {
      return {
        pixel_id: '',
        config_code: '',
        whatsapp_number: '5542988377640',
        status: 'inactive',
        whatsapp_contact_enabled: true,
        lead_form_submitted_enabled: true,
        budget_requested_enabled: true,
      };
    }

    return data;
  });

export const updateGPTAdsConfig = createServerFn({ method: "POST" })
  .validator((data) => gptAdsConfigSchema.parse(data))
  .handler(async ({ data }) => {
    const session = await getValidatedAdminSession();
    if (!session) throw new Error("Unauthorized");
    const supabase = getSupabaseClientWithToken(session.session.access_token);
    const { data: result, error } = await supabase
      .from('gpt_ads_config' as any)
      .upsert({
        ...data,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return result;
  });
