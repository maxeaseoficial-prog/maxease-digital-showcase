import { describe, expect, test } from "bun:test";
import { createClient } from "@supabase/supabase-js";

// Run with bun test src/test/gpt-ads-access.test.js against the connected Cloud.
function publicClient() {
  const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Cloud public configuration is required for access tests.");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

describe("GPT Ads public access", () => {
  test("visitors cannot read the full configuration records", async () => {
    const { data, error } = await publicClient().from("gpt_ads_config").select("*");
    expect(error).toBeNull();
    expect(data).toEqual([]);
  });

  test("public tracking receives only its allowlisted fields and no inactive code", async () => {
    const { data, error } = await publicClient().rpc("get_public_gpt_ads_config");
    expect(error).toBeNull();
    expect(data).not.toBeNull();
    expect(data.length).toBeLessThanOrEqual(1);
    for (const config of data) {
      expect(Object.keys(config).sort()).toEqual([
        "budget_requested_enabled", "config_code", "lead_form_submitted_enabled",
        "pixel_id", "status", "whatsapp_contact_enabled", "whatsapp_number",
      ]);
      if (config.status !== "active") {
        expect(config.pixel_id).toBeNull();
        expect(config.config_code).toBeNull();
      }
    }
  });
});