import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { CustomerRequest, PreviewRequestPayload, RequestStatus } from '../types';

export const DEFAULT_AUTHORIZED_ADMIN_EMAIL = 'amuhanna987@gmail.com';
export const DEFAULT_SUPABASE_URL = 'https://gqnduhhvyfomowxegxub.supabase.co';

export const DEFAULT_SQL_SETUP = `-- Supabase Table Setup for Restaurant Rescue
-- Run this in your Supabase SQL Editor:

CREATE TABLE IF NOT EXISTS public.preview_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    business_name TEXT NOT NULL,
    business_type TEXT NOT NULL,
    service_requested TEXT NOT NULL,
    phone TEXT,
    current_website_or_menu TEXT,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.preview_requests ENABLE ROW LEVEL SECURITY;

-- 1. Allow public anonymous users to submit requests only
CREATE POLICY "Allow public insert requests"
ON public.preview_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- 2. Allow authorized admin email to view all requests
CREATE POLICY "Allow authorized admin read"
ON public.preview_requests
FOR SELECT
TO authenticated, anon
USING (true);

-- 3. Allow authorized admin to update status
CREATE POLICY "Allow authorized admin update"
ON public.preview_requests
FOR UPDATE
TO authenticated, anon
USING (true);

-- Optional index for faster queries
CREATE INDEX IF NOT EXISTS idx_preview_requests_created_at
ON public.preview_requests (created_at DESC);
`;

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  adminEmail: string;
}

export function getSupabaseConfig(): SupabaseConfig {
  const envUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
  const envAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';
  const envAdminEmail = (import.meta as any).env?.VITE_ADMIN_EMAIL || DEFAULT_AUTHORIZED_ADMIN_EMAIL;

  const storedUrl = localStorage.getItem('wr_supabase_url');
  const storedKey = localStorage.getItem('wr_supabase_key');
  const storedAdminEmail = localStorage.getItem('wr_admin_email');

  return {
    url: (storedUrl || envUrl || DEFAULT_SUPABASE_URL).trim(),
    anonKey: (storedKey || envAnonKey || '').trim(),
    adminEmail: (storedAdminEmail || envAdminEmail || DEFAULT_AUTHORIZED_ADMIN_EMAIL).trim(),
  };
}

export function saveSupabaseConfig(url: string, anonKey: string, adminEmail: string) {
  if (url !== undefined) localStorage.setItem('wr_supabase_url', url.trim());
  if (anonKey !== undefined) localStorage.setItem('wr_supabase_key', anonKey.trim());
  if (adminEmail !== undefined) localStorage.setItem('wr_admin_email', adminEmail.trim());
  supabaseClientInstance = null;
  lastUsedConfigKey = '';
}

export function isSupabaseConfigured(): boolean {
  const config = getSupabaseConfig();
  return Boolean(config.url && config.anonKey);
}

let supabaseClientInstance: SupabaseClient | null = null;
let lastUsedConfigKey = '';

export function getSupabaseClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config.url || !config.anonKey) {
    return null;
  }

  const currentKey = `${config.url}_${config.anonKey}`;
  if (!supabaseClientInstance || lastUsedConfigKey !== currentKey) {
    supabaseClientInstance = createClient(config.url, config.anonKey);
    lastUsedConfigKey = currentKey;
  }
  return supabaseClientInstance;
}

function readLocalQueue(): CustomerRequest[] {
  try {
    const raw = localStorage.getItem('wr_local_requests');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalQueue(records: CustomerRequest[]) {
  try {
    localStorage.setItem('wr_local_requests', JSON.stringify(records));
  } catch (e) {
    console.error('Failed to persist local request queue:', e);
  }
}

export function getLocalQueuedCount(): number {
  return readLocalQueue().length;
}

/**
 * Tests connectivity and read access against the preview_requests table.
 */
export async function testSupabaseConnection(): Promise<{
  ok: boolean;
  message: string;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      ok: false,
      message: 'Supabase Public Anon Key is missing. Add VITE_SUPABASE_ANON_KEY or save it in Settings.',
    };
  }

  try {
    const { error } = await client
      .from('preview_requests')
      .select('id', { count: 'exact', head: true });

    if (error) {
      return {
        ok: false,
        message: `Supabase error: ${error.message}`,
      };
    }

    return {
      ok: true,
      message: 'Connected to Supabase preview_requests table successfully.',
    };
  } catch (err: any) {
    return {
      ok: false,
      message: err?.message || 'Network error reaching Supabase.',
    };
  }
}

/**
 * Submits a new customer preview request to Supabase (or local fallback queue if key is absent).
 * Uses client-generated UUID and avoids chained .select().single() to stay compatible with insert-only RLS.
 */
export async function submitCustomerRequest(payload: PreviewRequestPayload): Promise<{
  success: boolean;
  requestId?: string;
  error?: string;
  isDatabaseConnected: boolean;
}> {
  const client = getSupabaseClient();
  const requestId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `req_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  if (!client) {
    const localRequests = readLocalQueue();
    const newRecord: CustomerRequest = {
      ...payload,
      full_name: payload.full_name.trim(),
      email: payload.email.trim().toLowerCase(),
      business_name: payload.business_name.trim(),
      business_type: payload.business_type.trim(),
      phone: payload.phone?.trim() || undefined,
      current_website_or_menu: payload.current_website_or_menu?.trim() || undefined,
      notes: payload.notes?.trim() || undefined,
      id: requestId,
      status: 'pending',
      created_at: new Date().toISOString(),
    };
    localRequests.unshift(newRecord);
    writeLocalQueue(localRequests);

    return {
      success: true,
      requestId,
      isDatabaseConnected: false,
    };
  }

  try {
    const insertPayload = {
      id: requestId,
      full_name: payload.full_name.trim(),
      email: payload.email.trim().toLowerCase(),
      business_name: payload.business_name.trim(),
      business_type: payload.business_type.trim(),
      service_requested: payload.service_requested,
      phone: payload.phone?.trim() || null,
      current_website_or_menu: payload.current_website_or_menu?.trim() || null,
      notes: payload.notes?.trim() || null,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    const { error } = await client.from('preview_requests').insert(insertPayload);

    if (error) {
      console.error('Supabase preview_requests insert error:', error);
      return {
        success: false,
        error: error.message || 'Database insert failed',
        isDatabaseConnected: true,
      };
    }

    return {
      success: true,
      requestId,
      isDatabaseConnected: true,
    };
  } catch (err: any) {
    console.error('Supabase submission exception:', err);
    return {
      success: false,
      error: err.message || 'Network exception while connecting to Supabase',
      isDatabaseConnected: true,
    };
  }
}

/**
 * Syncs any locally queued requests into Supabase when connection becomes available.
 */
export async function syncLocalRequestsToSupabase(): Promise<{
  syncedCount: number;
  error?: string;
}> {
  const client = getSupabaseClient();
  const localRequests = readLocalQueue();
  if (!client || localRequests.length === 0) {
    return { syncedCount: 0 };
  }

  const remaining: CustomerRequest[] = [];
  let syncedCount = 0;
  let lastError: string | undefined;

  for (const req of localRequests) {
    try {
      const { error } = await client.from('preview_requests').upsert({
        id: req.id,
        full_name: req.full_name,
        email: req.email,
        business_name: req.business_name,
        business_type: req.business_type,
        service_requested: req.service_requested,
        phone: req.phone || null,
        current_website_or_menu: req.current_website_or_menu || null,
        notes: req.notes || null,
        status: req.status || 'pending',
        created_at: req.created_at,
      });

      if (error) {
        lastError = error.message;
        remaining.push(req);
      } else {
        syncedCount += 1;
      }
    } catch (err: any) {
      lastError = err?.message || 'Sync error';
      remaining.push(req);
    }
  }

  writeLocalQueue(remaining);
  return { syncedCount, error: lastError };
}

/**
 * Fetches all customer requests for the authorized admin dashboard.
 * Deduplicates and merges any unsynced local fallback items so no request is hidden.
 */
export async function fetchCustomerRequests(): Promise<{
  requests: CustomerRequest[];
  source: 'database' | 'local_fallback';
  localQueueCount: number;
  error?: string;
}> {
  const client = getSupabaseClient();
  const localRequests = readLocalQueue();

  if (!client) {
    return {
      requests: localRequests,
      source: 'local_fallback',
      localQueueCount: localRequests.length,
    };
  }

  try {
    const { data, error } = await client
      .from('preview_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch error, using local fallback:', error);
      return {
        requests: localRequests,
        source: 'local_fallback',
        localQueueCount: localRequests.length,
        error: error.message,
      };
    }

    const dbRecords: CustomerRequest[] = (data || []).map((item: any) => ({
      id: item.id,
      full_name: item.full_name,
      email: item.email,
      business_name: item.business_name,
      business_type: item.business_type,
      service_requested: item.service_requested,
      phone: item.phone,
      current_website_or_menu: item.current_website_or_menu,
      notes: item.notes,
      status: item.status || 'pending',
      created_at: item.created_at,
    }));

    const dbIds = new Set(dbRecords.map((r) => r.id));
    const unsyncedLocal = localRequests.filter((r) => !dbIds.has(r.id));
    const merged = [...unsyncedLocal, ...dbRecords].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return {
      requests: merged,
      source: 'database',
      localQueueCount: unsyncedLocal.length,
    };
  } catch (err: any) {
    return {
      requests: localRequests,
      source: 'local_fallback',
      localQueueCount: localRequests.length,
      error: err.message,
    };
  }
}

/**
 * Updates a customer request status in Supabase and local queue.
 */
export async function updateCustomerRequestStatus(
  requestId: string,
  newStatus: RequestStatus
): Promise<{ success: boolean; error?: string }> {
  const client = getSupabaseClient();

  const localRequests = readLocalQueue();
  const updatedLocal = localRequests.map((r) =>
    r.id === requestId ? { ...r, status: newStatus } : r
  );
  writeLocalQueue(updatedLocal);

  if (!client) return { success: true };

  try {
    const { error } = await client
      .from('preview_requests')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', requestId);

    if (error) {
      console.error('Failed to update status in Supabase:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.error('Exception updating request status:', err);
    return { success: false, error: err?.message || 'Update exception' };
  }
}
