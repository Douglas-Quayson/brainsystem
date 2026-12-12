import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ configured: false, website: null });

  const tenantId = new URL(request.url).searchParams.get("tenantId");
  let query = supabase.from("website_settings").select("*").limit(1);
  if (tenantId) query = query.eq("tenant_id", tenantId);
  const { data, error } = await query.maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ website: data });
}

export async function PUT(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ configured: false, error: "Supabase is not configured" }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  const body = await request.json();
  const tenantId = body.tenantId || null;
  const payload = { tenant_id: tenantId, name: body.name, tagline: body.tagline, primary_color: body.primaryColor, accent_color: body.accentColor, hero_image: body.heroImage, sections: body.sections, updated_by: user.id, updated_at: new Date().toISOString() };
  const { data, error } = await supabase.from("website_settings").upsert(payload, { onConflict: tenantId ? "tenant_id" : "name" }).select("*").maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  await supabase.from("audit_logs").insert({ tenant_id: tenantId, actor_user_id: user.id, action: "website.updated", entity_type: "website_settings", new_values: payload });
  return NextResponse.json({ website: data });
}
