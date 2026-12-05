import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Mail,
  KeyRound,
  LogOut,
  Save,
  UploadCloud,
  RotateCcw,
  Download,
  Plus,
  Trash2,
  Tv,
  Calendar,
  Church,
  PlayCircle,
  Radio,
  Landmark,
  Phone,
  LayoutTemplate,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useChannel } from '../context/ChannelContext';
import { encodeStreamUrl, getSecureStreamUrl } from '../utils/security';

const TABS = [
  { id: 'channel', label: 'Channel & Live TV', icon: Tv },
  { id: 'schedule', label: 'Daily Schedule', icon: Calendar },
  { id: 'services', label: 'Services & Mass', icon: Church },
  { id: 'shows', label: 'Featured Shows', icon: PlayCircle },
  { id: 'dth', label: 'DTH & Cable', icon: Radio },
  { id: 'donation', label: 'Donations & Bank', icon: Landmark },
  { id: 'contact', label: 'Contact & Social', icon: Phone },
  { id: 'pages', label: 'All Page Headers', icon: LayoutTemplate }
];

const PAGE_HEADER_LABELS = {
  liveTv: 'Live TV Page',
  schedule: 'Schedule Page',
  services: 'Services & Mass Page',
  shows: 'Shows & Archive Page',
  dth: 'DTH & Cable Page',
  donate: 'Donate Page',
  about: 'About Us Page',
  contact: 'Contact Page'
};

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition';
const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1';

export const AdminPage = () => {
  const {
    rawSiteData,
    isDraftMode,
    saveAdminDraft,
    discardAdminDraft,
    publishSiteData,
    showToast
  } = useChannel();

  // Auth state
  const [checkingSession, setCheckingSession] = useState(true);
  const [adminEmail, setAdminEmail] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [authStep, setAuthStep] = useState('email'); // 'email' | 'otp'
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [serverStatus, setServerStatus] = useState(null);
  const [devOfflineMode, setDevOfflineMode] = useState(false);

  // Editor state
  const [activeTab, setActiveTab] = useState('channel');
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(rawSiteData)));
  const [hlsUrlInput, setHlsUrlInput] = useState(() => getSecureStreamUrl(rawSiteData?.hlsStream?.token || ''));
  const [showHlsUrl, setShowHlsUrl] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Sync draft when rawSiteData updates externally (e.g. live fetch or discard)
  useEffect(() => {
    setDraft(JSON.parse(JSON.stringify(rawSiteData)));
    setHlsUrlInput(getSecureStreamUrl(rawSiteData?.hlsStream?.token || ''));
  }, [rawSiteData]);

  // Check existing server cookie session on load
  useEffect(() => {
    let active = true;
    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        if (res.ok) {
          const data = await res.json();
          if (active && data?.serverStatus) {
            setServerStatus(data.serverStatus);
          }
          if (active && data?.authenticated && data?.email) {
            setAdminEmail(data.email);
          }
        }
      } catch {
        // Ignore when running offline without serverless API
      } finally {
        if (active) setCheckingSession(false);
      }
    };
    checkSession();
    return () => {
      active = false;
    };
  }, []);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setAuthError('');
    const normalized = emailInput.trim().toLowerCase();
    if (!normalized) return;

    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalized })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (import.meta.env.DEV && res.status === 404) {
          setDevOfflineMode(true);
          setAdminEmail(normalized);
          showToast('Signed in via local dev preview mode.', 'info');
          return;
        }
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      setChallengeToken(data.challengeToken);
      setAuthStep('otp');
      showToast(`Verification code sent to ${normalized}`, 'success');
    } catch (err) {
      if (import.meta.env.DEV && err.name === 'TypeError') {
        setDevOfflineMode(true);
        setAdminEmail(normalized);
        showToast('Signed in via local dev preview mode.', 'info');
      } else {
        setAuthError(err.message || 'Could not send verification code.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.trim().toLowerCase(),
          otp: otpInput.trim(),
          challengeToken
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Invalid or expired verification code.');
      }
      setAdminEmail(data.email);
      setOtpInput('');
      setChallengeToken('');
      showToast(`Signed in as ${data.email}`, 'success');
    } catch (err) {
      setAuthError(err.message || 'Verification failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/session', { method: 'POST' });
    } catch {
      // Ignore
    }
    setAdminEmail('');
    setAuthStep('email');
    setOtpInput('');
    setChallengeToken('');
    setDevOfflineMode(false);
    showToast('Signed out of Admin Panel.', 'info');
  };

  const buildPayloadWithEncryptedStream = () => {
    const next = JSON.parse(JSON.stringify(draft));
    const trimmedUrl = hlsUrlInput.trim();
    if (trimmedUrl) {
      next.hlsStream = {
        ...next.hlsStream,
        token: encodeStreamUrl(trimmedUrl)
      };
    }
    return next;
  };

  const handleSaveDraft = () => {
    const payload = buildPayloadWithEncryptedStream();
    saveAdminDraft(payload);
  };

  const handlePublishLive = async () => {
    if (devOfflineMode) {
      showToast('Live publishing requires Vercel deployment. Draft saved locally instead.', 'info');
      handleSaveDraft();
      return;
    }
    setPublishing(true);
    try {
      const payload = buildPayloadWithEncryptedStream();
      await publishSiteData(payload);
    } catch (err) {
      showToast(err.message || 'Could not publish changes.', 'error');
    } finally {
      setPublishing(false);
    }
  };

  const handleExportJson = () => {
    const payload = buildPayloadWithEncryptedStream();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteData.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded siteData.json backup.', 'success');
  };

  const updateNested = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value
      }
    }));
  };

  const updateArrayItem = (arrayKey, index, field, value) => {
    setDraft((prev) => {
      const list = [...(prev[arrayKey] || [])];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, [arrayKey]: list };
    });
  };

  const removeArrayItem = (arrayKey, index) => {
    setDraft((prev) => {
      const list = [...(prev[arrayKey] || [])];
      list.splice(index, 1);
      return { ...prev, [arrayKey]: list };
    });
  };

  const addArrayItem = (arrayKey, template) => {
    setDraft((prev) => ({
      ...prev,
      [arrayKey]: [...(prev[arrayKey] || []), template]
    }));
  };

  if (checkingSession) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="text-center text-slate-600 text-sm font-medium">
          Checking admin session...
        </div>
      </div>
    );
  }

  // Login Screen
  if (!adminEmail) {
    return (
      <section className="min-h-[75vh] bg-gradient-to-br from-[#0B1A4A] via-[#132766] to-[#1B3A8C] py-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-amber-200/50 p-6 sm:p-8 text-slate-800">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900">
              Deva TV Admin Panel
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Sign in with your authorized admin email to edit website pages and publish live updates.
            </p>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {serverStatus && (!serverStatus.hasSessionSecret || !serverStatus.hasEmailProvider) && (
            <div className="mb-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1.5">
              <p className="font-bold">
                {serverStatus.platform === 'hostinger'
                  ? 'Hostinger Admin Secrets Setup Needed:'
                  : 'Vercel Environment Variables Setup Needed:'}
              </p>
              <ul className="space-y-1 text-[11px]">
                <li>
                  {serverStatus.hasSessionSecret ? 'OK' : 'Missing'}: <code>ADMIN_SESSION_SECRET</code>
                </li>
                <li>
                  {serverStatus.hasEmailProvider ? 'OK' : 'Missing'}:{' '}
                  {serverStatus.platform === 'hostinger'
                    ? <code>OTP_WEBHOOK_URL / BREVO_API_KEY / RESEND_API_KEY / USE_PHP_MAIL</code>
                    : <code>RESEND_API_KEY / BREVO_API_KEY / OTP_WEBHOOK_URL</code>}
                </li>
                {serverStatus.platform !== 'hostinger' && (
                  <li>
                    {serverStatus.hasGitHubToken ? 'OK' : 'Optional for Live Publish'}: <code>GITHUB_TOKEN</code>
                  </li>
                )}
              </ul>
              <p className="text-[11px] text-amber-700 pt-1">
                {serverStatus.platform === 'hostinger'
                  ? <>Configure <code>api/secrets.php</code> inside your Hostinger <code>public_html</code> folder (copy from <code>api/secrets.example.php</code>) and refresh this page.</>
                  : <>After adding variables in Vercel Dashboard -&gt; Settings -&gt; Environment Variables, click <strong>Redeploy</strong> on your latest deployment.</>}
              </p>
            </div>
          )}

          {authStep === 'email' ? (
            <form onSubmit={handleRequestOtp} autoComplete="off" className="space-y-4">
              <div>
                <label className={labelCls}>Authorized Admin Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    name="admin_login_id"
                    required
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="Enter authorized admin email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full btn-gold font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
              >
                <Mail className="w-4 h-4" />
                {authLoading ? 'Sending Code...' : 'Send Verification Code (OTP)'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                A 6-digit verification code has been sent to <strong>{emailInput}</strong>.
              </div>

              <div>
                <label className={labelCls}>6-Digit Verification Code</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    placeholder="123456"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                    className={`${inputCls} pl-10 tracking-widest font-mono text-base`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full btn-gold font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4" />
                {authLoading ? 'Verifying...' : 'Verify & Sign In'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthStep('email');
                  setOtpInput('');
                  setAuthError('');
                }}
                className="w-full text-xs font-semibold text-slate-500 hover:text-slate-800 py-1.5"
              >
                Change email or request a new code
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  // Admin CMS Dashboard
  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      {/* Top Admin Control Bar */}
      <div className="bg-[#0B1A4A] text-white border-b border-amber-400/30 sticky top-16 sm:top-20 xl:top-24 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" /> Signed in: {adminEmail}
            </span>
            {isDraftMode && (
              <span className="text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2.5 py-1 rounded-full">
                Local Preview Active
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSaveDraft}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 transition"
            >
              <Save className="w-3.5 h-3.5 text-amber-300" /> Save Draft (Preview)
            </button>

            <button
              onClick={handlePublishLive}
              disabled={publishing}
              className="px-4 py-2 rounded-xl btn-gold text-xs font-bold flex items-center gap-1.5 shadow disabled:opacity-60"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              {publishing ? 'Publishing...' : 'Publish Live'}
            </button>

            {isDraftMode && (
              <button
                onClick={discardAdminDraft}
                className="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Discard Draft
              </button>
            )}

            <button
              onClick={handleExportJson}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition"
              title="Download siteData.json backup"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-sm ${
                  active
                    ? 'bg-[#0B1A4A] text-[#FFD700] border border-[#FFD700]/40'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-6">
          {activeTab === 'channel' && (
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold font-heading text-slate-900">
                Channel Identity & Live Broadcast Stream
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Channel Short Name</label>
                  <input
                    className={inputCls}
                    value={draft.name || ''}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Channel Full Name</label>
                  <input
                    className={inputCls}
                    value={draft.channelFullName || ''}
                    onChange={(e) => setDraft({ ...draft, channelFullName: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>English Tagline</label>
                  <input
                    className={inputCls}
                    value={draft.tagline || ''}
                    onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Tamil Tagline</label>
                  <input
                    className={inputCls}
                    value={draft.tamilTagline || ''}
                    onChange={(e) => setDraft({ ...draft, tamilTagline: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Channel Description (Live TV, About & Footer)</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={draft.shortDesc || ''}
                  onChange={(e) => setDraft({ ...draft, shortDesc: e.target.value })}
                />
              </div>

              <div>
                <label className={labelCls}>Top Marquee Ticker Text</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={draft.tickerAnnouncement || ''}
                  onChange={(e) => setDraft({ ...draft, tickerAnnouncement: e.target.value })}
                />
              </div>

              <div className="border-t border-slate-200 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Live Player Mode</label>
                  <select
                    className={inputCls}
                    value={draft.liveStreamType || 'hls'}
                    onChange={(e) => setDraft({ ...draft, liveStreamType: e.target.value })}
                  >
                    <option value="hls">Direct HLS Broadcast (.m3u8)</option>
                    <option value="youtube">YouTube Live Embed</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>HLS Feed Display Name</label>
                  <input
                    className={inputCls}
                    value={draft.hlsStream?.name || ''}
                    onChange={(e) => updateNested('hlsStream', 'name', e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelCls}>
                    HLS Live Stream URL (.m3u8) — Encrypted automatically on save
                  </label>
                  <div className="flex gap-2">
                    <input
                      type={showHlsUrl ? 'text' : 'password'}
                      className={inputCls}
                      value={hlsUrlInput}
                      onChange={(e) => setHlsUrlInput(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowHlsUrl((v) => !v)}
                      className="px-3.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600"
                      title={showHlsUrl ? 'Hide URL' : 'Show URL'}
                    >
                      {showHlsUrl ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>YouTube Channel Handle</label>
                  <input
                    className={inputCls}
                    value={draft.youtubeStream?.channelHandle || ''}
                    onChange={(e) => updateNested('youtubeStream', 'channelHandle', e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelCls}>YouTube Channel ID</label>
                  <input
                    className={inputCls}
                    value={draft.youtubeStream?.channelId || ''}
                    onChange={(e) => updateNested('youtubeStream', 'channelId', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold font-heading text-slate-900">
                  Daily Broadcast Schedule ({draft.schedule?.length || 0} Programs)
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('schedule', {
                      id: Date.now(),
                      time: '04:00 PM',
                      title: 'New Program',
                      tamilTitle: 'புதிய நிகழ்ச்சி',
                      category: 'Prayer',
                      host: 'Deva TV',
                      duration: '30 min',
                      isLive: false,
                      image: '/images/schedule/suprabadam.jpg'
                    })
                  }
                  className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Program
                </button>
              </div>

              <div className="space-y-4">
                {(draft.schedule || []).map((item, idx) => (
                  <div key={item.id || idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Program #{idx + 1}</span>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(item.isLive)}
                            onChange={(e) => updateArrayItem('schedule', idx, 'isLive', e.target.checked)}
                          />
                          Live Badge
                        </label>
                        <button
                          type="button"
                          onClick={() => removeArrayItem('schedule', idx)}
                          className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className={labelCls}>Time</label>
                        <input
                          className={inputCls}
                          value={item.time || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'time', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Title</label>
                        <input
                          className={inputCls}
                          value={item.title || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'title', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Tamil Title</label>
                        <input
                          className={inputCls}
                          value={item.tamilTitle || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'tamilTitle', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Category</label>
                        <input
                          className={inputCls}
                          value={item.category || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'category', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Host / Celebrant</label>
                        <input
                          className={inputCls}
                          value={item.host || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'host', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Duration</label>
                        <input
                          className={inputCls}
                          value={item.duration || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'duration', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Image Path or URL</label>
                        <input
                          className={inputCls}
                          value={item.image || ''}
                          onChange={(e) => updateArrayItem('schedule', idx, 'image', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Broadcast Days</label>
                        <select
                          className={inputCls}
                          value={
                            Array.isArray(item.days) && item.days.includes('sunday')
                              ? 'sunday'
                              : Array.isArray(item.excludeDays) && item.excludeDays.includes('sunday')
                              ? 'weekday'
                              : 'all'
                          }
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => {
                              const list = [...(prev.schedule || [])];
                              const nextItem = { ...list[idx] };
                              delete nextItem.days;
                              delete nextItem.excludeDays;
                              if (val === 'sunday') nextItem.days = ['sunday'];
                              if (val === 'weekday') nextItem.excludeDays = ['sunday'];
                              list[idx] = nextItem;
                              return { ...prev, schedule: list };
                            });
                          }}
                        >
                          <option value="all">Every Day</option>
                          <option value="sunday">Sundays Only</option>
                          <option value="weekday">Mon – Sat Only (Excludes Sunday)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold font-heading text-slate-900">
                  Sacred Services & Mass Sponsoring ({draft.services?.length || 0})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('services', {
                      id: `service_${Date.now()}`,
                      title: 'New Devotional Service',
                      tamilTitle: 'புதிய நேர்ச்சை சேவை',
                      description: 'Service details and telecast timings.',
                      suggestedOffering: 500,
                      image: '/images/church-festival-live.jpg'
                    })
                  }
                  className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Service
                </button>
              </div>

              <div className="space-y-4">
                {(draft.services || []).map((svc, idx) => (
                  <div key={svc.id || idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Service #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('services', idx)}
                        className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={labelCls}>Title</label>
                        <input
                          className={inputCls}
                          value={svc.title || ''}
                          onChange={(e) => updateArrayItem('services', idx, 'title', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Tamil Title</label>
                        <input
                          className={inputCls}
                          value={svc.tamilTitle || ''}
                          onChange={(e) => updateArrayItem('services', idx, 'tamilTitle', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Suggested Offering (INR)</label>
                        <input
                          type="number"
                          className={inputCls}
                          value={svc.suggestedOffering ?? 0}
                          onChange={(e) =>
                            updateArrayItem('services', idx, 'suggestedOffering', Number(e.target.value) || 0)
                          }
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className={labelCls}>Image Path or URL</label>
                        <input
                          className={inputCls}
                          value={svc.image || ''}
                          onChange={(e) => updateArrayItem('services', idx, 'image', e.target.value)}
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className={labelCls}>Description</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={svc.description || ''}
                          onChange={(e) => updateArrayItem('services', idx, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shows' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold font-heading text-slate-900">
                  Featured Shows ({draft.shows?.length || 0})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('shows', {
                      id: `show-${Date.now()}`,
                      title: 'New Show Series',
                      tamilTitle: 'புதிய நிகழ்ச்சி',
                      category: 'Devotion',
                      episodes: 10,
                      duration: '30m',
                      thumbnail: '/images/saint-devasahayam.jpg',
                      description: 'Show summary.'
                    })
                  }
                  className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Show
                </button>
              </div>

              <div className="space-y-4">
                {(draft.shows || []).map((show, idx) => (
                  <div key={show.id || idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Show #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('shows', idx)}
                        className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className={labelCls}>Title</label>
                        <input
                          className={inputCls}
                          value={show.title || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'title', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Tamil Title</label>
                        <input
                          className={inputCls}
                          value={show.tamilTitle || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'tamilTitle', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Category</label>
                        <input
                          className={inputCls}
                          value={show.category || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'category', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Episodes</label>
                        <input
                          type="number"
                          className={inputCls}
                          value={show.episodes ?? 1}
                          onChange={(e) => updateArrayItem('shows', idx, 'episodes', Number(e.target.value) || 0)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Duration</label>
                        <input
                          className={inputCls}
                          value={show.duration || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'duration', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Thumbnail URL</label>
                        <input
                          className={inputCls}
                          value={show.thumbnail || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'thumbnail', e.target.value)}
                        />
                      </div>
                      <div className="sm:col-span-2 lg:col-span-3">
                        <label className={labelCls}>Description</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={show.description || ''}
                          onChange={(e) => updateArrayItem('shows', idx, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'dth' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold font-heading text-slate-900">
                  DTH, Smart TV & Cable Platforms ({draft.dthPlatforms?.length || 0})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('dthPlatforms', {
                      name: 'New Cable Network',
                      channelNo: 'Channel 100',
                      quality: 'Full HD',
                      icon: 'Cast'
                    })
                  }
                  className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Platform
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(draft.dthPlatforms || []).map((p, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Platform #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('dthPlatforms', idx)}
                        className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Network / App Name</label>
                        <input
                          className={inputCls}
                          value={p.name || ''}
                          onChange={(e) => updateArrayItem('dthPlatforms', idx, 'name', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Channel Number / Handle</label>
                        <input
                          className={inputCls}
                          value={p.channelNo || ''}
                          onChange={(e) => updateArrayItem('dthPlatforms', idx, 'channelNo', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Quality</label>
                        <input
                          className={inputCls}
                          value={p.quality || ''}
                          onChange={(e) => updateArrayItem('dthPlatforms', idx, 'quality', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Icon</label>
                        <select
                          className={inputCls}
                          value={p.icon || 'Tv'}
                          onChange={(e) => updateArrayItem('dthPlatforms', idx, 'icon', e.target.value)}
                        >
                          <option value="Tv">TV / App</option>
                          <option value="Wifi">Online / Fiber</option>
                          <option value="Cast">Cable / DTH</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'donation' && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold font-heading text-slate-900">
                Donation, Bank Transfer & UPI Settings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Beneficiary / Trust Name</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.trustName || ''}
                    onChange={(e) => updateNested('donation', 'trustName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Bank Name</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.bankName || ''}
                    onChange={(e) => updateNested('donation', 'bankName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Branch</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.branch || ''}
                    onChange={(e) => updateNested('donation', 'branch', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Account Number</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.accountNumber || ''}
                    onChange={(e) => updateNested('donation', 'accountNumber', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>IFSC Code</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.ifscCode || ''}
                    onChange={(e) => updateNested('donation', 'ifscCode', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>UPI ID / Mobile Number</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.upiId || ''}
                    onChange={(e) => updateNested('donation', 'upiId', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Payment QR Image Path or URL</label>
                  <input
                    className={inputCls}
                    placeholder="/images/payment-qr.jpg"
                    value={draft.donation?.qrImage || ''}
                    onChange={(e) => updateNested('donation', 'qrImage', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>UPI QR Note</label>
                  <input
                    className={inputCls}
                    value={draft.donation?.qrNote || ''}
                    onChange={(e) => updateNested('donation', 'qrNote', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold font-heading text-slate-900">
                Contact Info, Studio Map & Social Media
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Full Studio Address</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={draft.contact?.address || ''}
                    onChange={(e) => updateNested('contact', 'address', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Primary Phone</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.phone1 || ''}
                    onChange={(e) => updateNested('contact', 'phone1', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Secondary Phone</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.phone2 || ''}
                    onChange={(e) => updateNested('contact', 'phone2', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Prayer Hotline</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.prayerHotline || ''}
                    onChange={(e) => updateNested('contact', 'prayerHotline', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>WhatsApp Number</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.whatsapp || ''}
                    onChange={(e) => updateNested('contact', 'whatsapp', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Official Email</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.email || ''}
                    onChange={(e) => updateNested('contact', 'email', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Prayer Petitions Email</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.prayerEmail || ''}
                    onChange={(e) => updateNested('contact', 'prayerEmail', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Google Maps Direct Link</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.googleMapsUrl || ''}
                    onChange={(e) => updateNested('contact', 'googleMapsUrl', e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Google Maps Embed URL (iframe src)</label>
                  <input
                    className={inputCls}
                    value={draft.contact?.mapEmbedUrl || ''}
                    onChange={(e) => updateNested('contact', 'mapEmbedUrl', e.target.value)}
                  />
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>YouTube URL</label>
                  <input
                    className={inputCls}
                    value={draft.social?.youtube || ''}
                    onChange={(e) => updateNested('social', 'youtube', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Facebook Page URL</label>
                  <input
                    className={inputCls}
                    value={draft.social?.facebook || ''}
                    onChange={(e) => updateNested('social', 'facebook', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Instagram Profile URL</label>
                  <input
                    className={inputCls}
                    value={draft.social?.instagram || ''}
                    onChange={(e) => updateNested('social', 'instagram', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Instagram Handle</label>
                  <input
                    className={inputCls}
                    value={draft.social?.instagramHandle || ''}
                    onChange={(e) => updateNested('social', 'instagramHandle', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Instagram QR Image Path</label>
                  <input
                    className={inputCls}
                    value={draft.social?.instagramQr || ''}
                    onChange={(e) => updateNested('social', 'instagramQr', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls}>Play Store App Link</label>
                  <input
                    className={inputCls}
                    value={draft.social?.playStore || ''}
                    onChange={(e) => updateNested('social', 'playStore', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pages' && (
            <div className="space-y-5">
              <h2 className="text-xl font-extrabold font-heading text-slate-900">
                Sub-Page Headers, Titles & Subtitles
              </h2>

              <div className="space-y-4">
                {Object.entries(PAGE_HEADER_LABELS).map(([key, label]) => {
                  const pageHeader = draft.pageHeaders?.[key] || {};
                  return (
                    <div key={key} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <h3 className="font-bold text-slate-800 text-sm">{label}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className={labelCls}>Badge</label>
                          <input
                            className={inputCls}
                            value={pageHeader.badge || ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                pageHeaders: {
                                  ...(prev.pageHeaders || {}),
                                  [key]: { ...(prev.pageHeaders?.[key] || {}), badge: e.target.value }
                                }
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={labelCls}>English Title</label>
                          <input
                            className={inputCls}
                            value={pageHeader.title || ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                pageHeaders: {
                                  ...(prev.pageHeaders || {}),
                                  [key]: { ...(prev.pageHeaders?.[key] || {}), title: e.target.value }
                                }
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Tamil Title</label>
                          <input
                            className={inputCls}
                            value={pageHeader.tamilTitle || ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                pageHeaders: {
                                  ...(prev.pageHeaders?.[key] || {}),
                                  tamilTitle: e.target.value
                                }
                              }))
                            }
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className={labelCls}>Subtitle</label>
                          <textarea
                            rows={2}
                            className={inputCls}
                            value={pageHeader.subtitle || ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                pageHeaders: {
                                  ...(prev.pageHeaders || {}),
                                  [key]: { ...(prev.pageHeaders?.[key] || {}), subtitle: e.target.value }
                                }
                              }))
                            }
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
