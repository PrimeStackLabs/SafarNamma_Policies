import React, { useEffect, useMemo, useState } from 'react';
import {
  ALL_POLICY_DOCUMENTS,
  POLICY_BY_SLUG,
  type PolicyBlock,
  type PolicyDocument,
} from './policies';

const API_BASE = ((import.meta as any).env?.VITE_API_BASE_URL || '/api/legal');

function getInitialSlug(): string {
  const pathSlug = window.location.pathname.replace(/^\/legal\//, '').replace(/^\/+|\/+$/g, '');
  if (pathSlug && POLICY_BY_SLUG[pathSlug]) return pathSlug;
  const hashSlug = window.location.hash.replace(/^#\/?(legal\/)?/, '');
  if (hashSlug && POLICY_BY_SLUG[hashSlug]) return hashSlug;
  return 'privacy-policy';
}

function renderInlineFormatting(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function PolicyBlockView({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case 'subheading':
      return <h3 className="policy-subheading">{renderInlineFormatting(block.text || '')}</h3>;
    case 'blockquote':
      return <blockquote className="policy-quote">{renderInlineFormatting(block.text || '')}</blockquote>;
    case 'list':
      return (
        <ul className="policy-list">
          {(block.items || []).map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="table-wrap">
          <table className="policy-table">
            <thead>
              <tr>
                {(block.headers || []).map((h, i) => (
                  <th key={i}>{renderInlineFormatting(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(block.rows || []).map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{renderInlineFormatting(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p className="policy-paragraph">{renderInlineFormatting(block.text || '')}</p>;
  }
}

function AccountDeletionWidget() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [requestCode, setRequestCode] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [previewCode, setPreviewCode] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/account-deletion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, reason, source: 'WEBSITE' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Unable to initiate account deletion.');
      setRequestCode(json.data?.requestCode || '');
      setPreviewCode(json.data?.verificationCode || null);
      setStatusMessage(
        `Deletion request ${json.data?.requestCode} created. Complete verification below to permanently delete/anonymize eligible data.`
      );
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit deletion request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/account-deletion/${encodeURIComponent(requestCode)}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verificationCode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Verification failed.');
      setStatusMessage(
        `Request ${requestCode} COMPLETED. Your eligible personal data has been permanently deleted or anonymized.`
      );
      setPreviewCode(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Verification failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="deletion-widget">
      <h3>Self-Service Permanent Account Deletion Portal</h3>
      <p>
        Submit your registered email to initiate permanent account deletion (not temporary deactivation).
        Statutory tax/invoice records may be retained in anonymized form as required by Indian law.
      </p>

      {errorMessage && <div className="alert alert-error">{errorMessage}</div>}
      {statusMessage && <div className="alert alert-success">{statusMessage}</div>}

      {!requestCode ? (
        <form onSubmit={handleRequest} className="deletion-form">
          <div className="form-grid">
            <label>
              <span>Registered Email *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              <span>Mobile Number (Optional)</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
              />
            </label>
          </div>
          <label>
            <span>Reason (Optional)</span>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Optional feedback"
            />
          </label>
          <button type="submit" className="btn-danger" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Request Permanent Account Deletion'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="deletion-form">
          {previewCode && (
            <div className="code-preview">
              Sandbox Verification Code: <strong>{previewCode}</strong>
            </div>
          )}
          <label>
            <span>Enter 6-Digit Verification Code *</span>
            <input
              type="text"
              required
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="6-digit code"
            />
          </label>
          <button type="submit" className="btn-danger" disabled={submitting}>
            {submitting ? 'Verifying & Deleting...' : 'Confirm Permanent Deletion'}
          </button>
        </form>
      )}
    </div>
  );
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string>(getInitialSlug);
  const [searchQuery, setSearchQuery] = useState('');

  const activeDoc: PolicyDocument = POLICY_BY_SLUG[activeSlug] || ALL_POLICY_DOCUMENTS[0];

  const selectPolicy = (slug: string) => {
    setActiveSlug(slug);
    setSearchQuery('');
    window.history.pushState({}, '', `/legal/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title = `${activeDoc.title} — Legal & Compliance`;
  }, [activeDoc]);

  useEffect(() => {
    const onPopState = () => setActiveSlug(getInitialSlug());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeDoc.sections;
    return activeDoc.sections.filter((sec) => {
      if (sec.heading.toLowerCase().includes(q)) return true;
      return sec.blocks.some((b) => {
        if (b.text?.toLowerCase().includes(q)) return true;
        if (b.items?.some((it) => it.toLowerCase().includes(q))) return true;
        if (b.rows?.some((r) => r.some((c) => c.toLowerCase().includes(q)))) return true;
        return false;
      });
    });
  }, [activeDoc, searchQuery]);

  const customerPolicies = ALL_POLICY_DOCUMENTS.filter((d) => d.category === 'CUSTOMER_POLICY');
  const partnerAndAudit = ALL_POLICY_DOCUMENTS.filter((d) => d.category !== 'CUSTOMER_POLICY');

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-tag">Legal &amp; Compliance</span>
          </div>
          <div className="topbar-actions">
            <input
              type="search"
              className="search-input"
              placeholder="Search current policy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button" className="btn-print" onClick={() => window.print()}>
              Print / PDF
            </button>
          </div>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-group">
            <div className="sidebar-title">Customer Legal Policies</div>
            {customerPolicies.map((doc) => (
              <button
                key={doc.slug}
                type="button"
                className={`nav-item ${doc.slug === activeDoc.slug ? 'active' : ''}`}
                onClick={() => selectPolicy(doc.slug)}
              >
                {doc.title}
              </button>
            ))}
          </div>

          <div className="sidebar-group">
            <div className="sidebar-title">Partner &amp; Play Store Compliance</div>
            {partnerAndAudit.map((doc) => (
              <button
                key={doc.slug}
                type="button"
                className={`nav-item ${doc.slug === activeDoc.slug ? 'active' : ''}`}
                onClick={() => selectPolicy(doc.slug)}
              >
                {doc.title}
              </button>
            ))}
          </div>
        </aside>

        <main className="content">
          <div className="doc-header">
            <div className="doc-badges">
              <span className="badge badge-blue">Version {activeDoc.version}</span>
              <span className="badge badge-slate">Updated {activeDoc.lastUpdated}</span>
              <span className="badge badge-mono">/legal/{activeDoc.slug}</span>
            </div>
            <h1>{activeDoc.title}</h1>
            <p className="doc-summary">{activeDoc.summary}</p>
          </div>

          {activeDoc.sections.length > 2 && !searchQuery && (
            <nav className="toc">
              <div className="toc-title">Table of Contents</div>
              <div className="toc-links">
                {activeDoc.sections.map((sec) => (
                  <a key={sec.id} href={`#${sec.id}`}>
                    {sec.heading}
                  </a>
                ))}
              </div>
            </nav>
          )}

          {filteredSections.length === 0 ? (
            <div className="empty-state">No sections matched "{searchQuery}".</div>
          ) : (
            filteredSections.map((sec) => (
              <section key={sec.id} id={sec.id} className="policy-section">
                <h2>{sec.heading}</h2>
                {sec.blocks.map((block, idx) => (
                  <PolicyBlockView key={idx} block={block} />
                ))}
              </section>
            ))
          )}

          {activeDoc.slug === 'account-deletion' && <AccountDeletionWidget />}

          <footer className="doc-footer">
            Publicly accessible legal documentation · Source code generated from{' '}
            <code>{activeDoc.fileName}</code>
          </footer>
        </main>
      </div>
    </div>
  );
}
