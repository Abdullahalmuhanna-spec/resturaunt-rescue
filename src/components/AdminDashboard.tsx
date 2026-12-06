import React, { useState, useEffect } from 'react';
import {
  X,
  Database,
  RefreshCw,
  Search,
  Settings,
  Copy,
  Check,
  AlertCircle,
  UploadCloud,
} from 'lucide-react';
import { CustomerRequest, RequestStatus } from '../types';
import {
  fetchCustomerRequests,
  updateCustomerRequestStatus,
  getSupabaseConfig,
  saveSupabaseConfig,
  testSupabaseConnection,
  syncLocalRequestsToSupabase,
  DEFAULT_SQL_SETUP,
  DEFAULT_AUTHORIZED_ADMIN_EMAIL,
} from '../lib/supabase';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [requests, setRequests] = useState<CustomerRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [source, setSource] = useState<'database' | 'local_fallback'>('local_fallback');
  const [localQueueCount, setLocalQueueCount] = useState<number>(0);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<CustomerRequest | null>(null);

  // Supabase Settings & SQL Modal State
  const [showSettings, setShowSettings] = useState(false);
  const [showSqlSetup, setShowSqlSetup] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const [config, setConfig] = useState(getSupabaseConfig());
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionNotice, setConnectionNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [isSyncingQueue, setIsSyncingQueue] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    setFetchError(null);
    const result = await fetchCustomerRequests();
    setRequests(result.requests);
    setSource(result.source);
    setLocalQueueCount(result.localQueueCount);
    if (result.error) {
      setFetchError(result.error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      setConfig(getSupabaseConfig());
      loadData();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (showSqlSetup) {
        setShowSqlSetup(false);
      } else if (showSettings) {
        setShowSettings(false);
      } else if (selectedRequest) {
        setSelectedRequest(null);
      } else {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showSqlSetup, showSettings, selectedRequest, onClose]);

  if (!isOpen) return null;

  const handleStatusChange = async (requestId: string, newStatus: RequestStatus) => {
    setActionFeedback(null);
    const prevRequests = requests;
    const prevSelected = selectedRequest;

    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: newStatus } : r))
    );
    if (selectedRequest && selectedRequest.id === requestId) {
      setSelectedRequest({ ...selectedRequest, status: newStatus });
    }

    const res = await updateCustomerRequestStatus(requestId, newStatus);
    if (!res.success) {
      setRequests(prevRequests);
      setSelectedRequest(prevSelected);
      setActionFeedback(res.error || 'Failed to update status in Supabase.');
    }
  };

  const handleSaveAndTestConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTestingConnection(true);
    setConnectionNotice(null);

    saveSupabaseConfig(config.url, config.anonKey, config.adminEmail);
    const testRes = await testSupabaseConnection();
    setConnectionNotice({ ok: testRes.ok, text: testRes.message });
    setIsTestingConnection(false);

    if (testRes.ok) {
      await loadData();
    }
  };

  const handleSyncLocalQueue = async () => {
    setIsSyncingQueue(true);
    setActionFeedback(null);
    const syncRes = await syncLocalRequestsToSupabase();
    if (syncRes.error) {
      setActionFeedback(`Sync partially failed: ${syncRes.error}`);
    } else if (syncRes.syncedCount > 0) {
      setActionFeedback(`Synced ${syncRes.syncedCount} local request(s) to Supabase.`);
    } else {
      setActionFeedback('No pending local requests could be synced yet.');
    }
    await loadData();
    setIsSyncingQueue(false);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(DEFAULT_SQL_SETUP);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      setActionFeedback('Clipboard access unavailable — please copy the SQL block manually.');
    }
  };

  const filteredRequests = requests.filter((r) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      r.full_name?.toLowerCase().includes(q) ||
      r.business_name?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0B261C]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-dashboard-title"
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#123C2D]/20 text-[#111A16] flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#123C2D] text-white flex items-center justify-between shrink-0 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#0B261C] px-2.5 py-0.5 rounded border border-white/15">
                Restaurant Rescue · Admin Desk
              </span>
              <span className="text-xs text-[#DCEAE2]">
                Authorized: {config.adminEmail || DEFAULT_AUTHORIZED_ADMIN_EMAIL}
              </span>
            </div>
            <h2 id="admin-dashboard-title" className="text-xl sm:text-2xl font-extrabold text-white">
              Customer Preview Requests
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConnectionNotice(null);
                setShowSettings(true);
              }}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Supabase Database Settings"
              aria-label="Open Supabase Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin dashboard"
              className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Database Status Bar */}
        <div className="bg-[#F6F9F7] px-6 py-2.5 border-b border-[#123C2D]/12 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                source === 'database' ? 'bg-emerald-600' : 'bg-amber-500'
              }`}
            />
            <span className="font-semibold text-[#123C2D]">
              {source === 'database'
                ? 'Connected to Supabase (preview_requests)'
                : 'Using Local Browser Queue (Add Supabase Anon Key in Settings)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {source === 'database' && localQueueCount > 0 && (
              <button
                type="button"
                onClick={handleSyncLocalQueue}
                disabled={isSyncingQueue}
                className="px-2.5 py-1 rounded bg-[#123C2D] hover:bg-[#0B261C] text-white font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>
                  {isSyncingQueue ? 'Syncing...' : `Sync Local Queue (${localQueueCount})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSqlSetup(true)}
              className="text-[#123C2D] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>View SQL Setup</span>
            </button>
            <button
              type="button"
              onClick={loadData}
              className="p-1.5 hover:bg-white rounded text-[#123C2D] transition-colors cursor-pointer"
              title="Refresh Requests"
              aria-label="Refresh requests"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Alerts if database reported an error or feedback */}
        {(fetchError || actionFeedback) && (
          <div className="px-6 pt-3 shrink-0 space-y-2">
            {fetchError && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Supabase notice: {fetchError}</span>
              </div>
            )}
            {actionFeedback && (
              <div className="p-3 rounded-lg bg-[#EBF2EE] border border-[#123C2D]/20 text-xs text-[#123C2D] flex items-center justify-between gap-2">
                <span>{actionFeedback}</span>
                <button
                  type="button"
                  onClick={() => setActionFeedback(null)}
                  className="text-[#123C2D] font-bold underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        )}

        {/* Search & Filter Strip */}
        <div className="p-4 sm:p-6 bg-white border-b border-[#123C2D]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475750]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client name, restaurant, or email..."
              className="w-full pl-10 pr-4 py-2 bg-[#F6F9F7] border border-[#123C2D]/15 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#123C2D]/20 text-[#111A16]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#475750] shrink-0">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter requests by status"
              className="px-3 py-2 bg-[#F6F9F7] border border-[#123C2D]/15 rounded-lg text-xs font-semibold text-[#123C2D] focus:outline-none cursor-pointer"
            >
              <option value="all">All Requests ({requests.length})</option>
              <option value="pending">Pending</option>
              <option value="in_review">In Review</option>
              <option value="preview_ready">Preview Ready</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 text-left">
          {isLoading ? (
            <div className="text-center py-16 space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#123C2D]" />
              <p className="text-xs text-[#475750]">Loading customer requests...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-16 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
              <AlertCircle className="w-10 h-10 text-[#123C2D]/40 mx-auto mb-2" />
              <p className="text-sm font-bold text-[#123C2D]">No Requests Found</p>
              <p className="text-xs text-[#475750] mt-1">
                Submissions from the Free Preview form and Studio Contact form will appear here.
              </p>
            </div>
          ) : (
            <div className="border border-[#123C2D]/12 rounded-xl overflow-x-auto bg-white shadow-xs">
              <table className="w-full text-xs text-left min-w-[640px]">
                <thead className="bg-[#F6F9F7] border-b border-[#123C2D]/12 text-[#123C2D] font-bold">
                  <tr>
                    <th className="p-3.5">Restaurant &amp; Contact</th>
                    <th className="p-3.5">Service Requested</th>
                    <th className="p-3.5">Date Submitted</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#123C2D]/10">
                  {filteredRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#F6F9F7] transition-colors">
                      <td className="p-3.5 font-semibold text-[#123C2D]">
                        <div>
                          <span className="block font-bold text-sm text-[#111A16]">
                            {req.business_name}
                          </span>
                          <span className="text-[11px] text-[#475750]">
                            {req.full_name} · {req.email}
                          </span>
                          {req.phone && (
                            <span className="block text-[10px] text-[#475750]">
                              Phone: {req.phone}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3.5 text-[#111A16]/85 capitalize">
                        <span className="bg-[#EBF2EE] text-[#123C2D] px-2.5 py-0.5 rounded font-semibold text-[11px]">
                          {req.service_requested?.replace('_', ' ') || 'Digital Menu'}
                        </span>
                      </td>
                      <td className="p-3.5 text-[#475750] tabular-nums">
                        {new Date(req.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-3.5">
                        <select
                          value={req.status}
                          onChange={(e) =>
                            handleStatusChange(req.id, e.target.value as RequestStatus)
                          }
                          aria-label={`Status for ${req.business_name}`}
                          className="text-xs font-bold p-1.5 rounded-lg border border-[#123C2D]/20 bg-white text-[#123C2D]"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_review">In Review</option>
                          <option value="preview_ready">Preview Ready</option>
                          <option value="completed">Completed</option>
                        </select>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(req)}
                          className="px-3 py-1.5 rounded-lg bg-[#123C2D] text-white text-[11px] font-bold hover:bg-[#0B261C] transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Request Detail Drawer */}
        {selectedRequest && (
          <div
            className="fixed inset-0 z-60 bg-[#0B261C]/75 flex items-center justify-center p-4"
            onClick={() => setSelectedRequest(null)}
          >
            <div
              className="bg-white rounded-2xl p-6 max-w-lg w-full text-left space-y-4 shadow-2xl border border-[#123C2D]/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#123C2D]/12">
                <h3 className="font-bold text-base text-[#123C2D]">
                  Request Details: {selectedRequest.business_name}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  aria-label="Close request details"
                  className="p-1 rounded hover:bg-[#F6F9F7] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-[#111A16]/85">
                <p><strong>Contact Name:</strong> {selectedRequest.full_name}</p>
                <p><strong>Email:</strong> {selectedRequest.email}</p>
                <p><strong>Phone:</strong> {selectedRequest.phone || 'Not provided'}</p>
                <p><strong>Establishment:</strong> {selectedRequest.business_type}</p>
                <p><strong>Service:</strong> {selectedRequest.service_requested}</p>
                <p><strong>Current Link:</strong> {selectedRequest.current_website_or_menu || 'None'}</p>
                <div className="pt-2">
                  <strong>Notes / Message:</strong>
                  <p className="mt-1 p-3 bg-[#F6F9F7] rounded-lg border border-[#123C2D]/12 italic">
                    {selectedRequest.notes || 'No notes attached.'}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#123C2D]/12 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  className="px-4 py-2 bg-[#123C2D] text-white text-xs font-bold rounded-lg hover:bg-[#0B261C] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Settings Modal */}
        {showSettings && (
          <div
            className="fixed inset-0 z-60 bg-[#0B261C]/75 flex items-center justify-center p-4"
            onClick={() => setShowSettings(false)}
          >
            <div
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-lg w-full text-left space-y-4 shadow-2xl border border-[#123C2D]/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#123C2D]/12">
                <h3 className="font-bold text-base text-[#123C2D] flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  <span>Supabase Connection Settings</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  aria-label="Close settings"
                  className="p-1 rounded hover:bg-[#F6F9F7] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {connectionNotice && (
                <div
                  className={`p-3 rounded-lg text-xs font-semibold ${
                    connectionNotice.ok
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {connectionNotice.text}
                </div>
              )}

              <form onSubmit={handleSaveAndTestConfig} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-[#123C2D] block mb-1">
                    Supabase Project URL
                  </label>
                  <input
                    type="url"
                    required
                    value={config.url}
                    onChange={(e) => setConfig({ ...config, url: e.target.value })}
                    className="w-full p-2.5 bg-[#F6F9F7] border border-[#123C2D]/20 rounded-lg text-xs text-[#111A16]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#123C2D] block mb-1">
                    Supabase Public Anon Key
                  </label>
                  <input
                    type="text"
                    value={config.anonKey}
                    onChange={(e) => setConfig({ ...config, anonKey: e.target.value })}
                    placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    className="w-full p-2.5 bg-[#F6F9F7] border border-[#123C2D]/20 rounded-lg text-xs font-mono text-[#111A16]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#123C2D] block mb-1">
                    Authorized Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={config.adminEmail}
                    onChange={(e) => setConfig({ ...config, adminEmail: e.target.value })}
                    className="w-full p-2.5 bg-[#F6F9F7] border border-[#123C2D]/20 rounded-lg text-xs text-[#111A16]"
                  />
                </div>

                <div className="pt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSqlSetup(true)}
                    className="text-xs text-[#123C2D] hover:underline font-semibold cursor-pointer"
                  >
                    View SQL setup instructions
                  </button>

                  <button
                    type="submit"
                    disabled={isTestingConnection}
                    className="px-4 py-2 bg-[#123C2D] text-white text-xs font-bold rounded-lg hover:bg-[#0B261C] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isTestingConnection ? 'Testing...' : 'Save & Test Connection'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SQL Setup Instructions Modal */}
        {showSqlSetup && (
          <div
            className="fixed inset-0 z-70 bg-[#0B261C]/80 flex items-center justify-center p-4"
            onClick={() => setShowSqlSetup(false)}
          >
            <div
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl w-full text-left space-y-4 shadow-2xl border border-[#123C2D]/20 max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#123C2D]/12 shrink-0">
                <h3 className="font-bold text-base text-[#123C2D] flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  <span>Supabase SQL Setup for preview_requests</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSqlSetup(false)}
                  aria-label="Close SQL modal"
                  className="p-1 rounded hover:bg-[#F6F9F7] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-[#475750] overflow-y-auto flex-1">
                <p>
                  Copy and paste this SQL into your <strong>Supabase Dashboard → SQL Editor</strong> and click <strong>Run</strong> to configure <code className="font-mono bg-[#F6F9F7] px-1">preview_requests</code> and Row Level Security (RLS):
                </p>

                <div className="relative">
                  <button
                    type="button"
                    onClick={handleCopySql}
                    className="absolute top-2 right-2 px-2.5 py-1 bg-white/15 hover:bg-white/25 text-white rounded text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    {copiedSql ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedSql ? 'Copied!' : 'Copy SQL'}</span>
                  </button>
                  <pre className="p-4 bg-[#0B261C] text-[#DCEAE2] rounded-xl overflow-x-auto text-[11px] font-mono leading-relaxed border border-white/10">
                    {DEFAULT_SQL_SETUP}
                  </pre>
                </div>
              </div>

              <div className="pt-3 border-t border-[#123C2D]/12 flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setShowSqlSetup(false)}
                  className="px-4 py-2 bg-[#123C2D] text-white text-xs font-bold rounded-lg hover:bg-[#0B261C] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 bg-[#F6F9F7] border-t border-[#123C2D]/12 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#123C2D] text-white text-xs font-bold hover:bg-[#0B261C] transition-colors cursor-pointer"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
