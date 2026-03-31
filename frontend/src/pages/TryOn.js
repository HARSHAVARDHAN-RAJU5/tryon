import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:4000';

/* ─── Floating Chat Widget Styles (scoped via inline + injected) ─── */
const chatStyles = `
  .fab {
    position: fixed;
    bottom: 28px;
    right: 28px;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: var(--navy, #0D1B3E);
    color: #fff;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    box-shadow: 0 4px 20px rgba(13,27,62,.35);
    z-index: 1000;
    transition: transform .2s, box-shadow .2s;
  }
  .fab:hover { transform: scale(1.08); box-shadow: 0 8px 28px rgba(13,27,62,.45); }
  .fab .fab-badge {
    position: absolute;
    top: -3px; right: -3px;
    width: 14px; height: 14px;
    border-radius: 50%;
    background: #e05252;
    border: 2px solid #fff;
    animation: pulse-badge 2s infinite;
  }
  @keyframes pulse-badge {
    0%,100% { transform: scale(1); }
    50%      { transform: scale(1.25); }
  }

  .chat-drawer {
    position: fixed;
    bottom: 96px;
    right: 28px;
    width: 400px;
    max-height: 680px;
    background: #faf9f6;
    border: 1px solid #e2ddd6;
    border-radius: 18px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 12px 48px rgba(13,27,62,.18);
    z-index: 999;
    transform-origin: bottom right;
    animation: drawerIn .22s cubic-bezier(.34,1.56,.64,1);
  }
  @keyframes drawerIn {
    from { opacity: 0; transform: scale(.88) translateY(16px); }
    to   { opacity: 1; transform: scale(1)  translateY(0);     }
  }

  .chat-drawer-head {
    background: var(--navy, #0D1B3E);
    padding: .75rem 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .chat-drawer-head-left {
    display: flex; align-items: center; gap: .6rem;
  }
  .chat-avatar {
    width: 32px; height: 32px;
    border-radius: 50%;
    background: rgba(255,255,255,.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem;
  }
  .chat-drawer-title { color: #fff; font-size: .85rem; font-weight: 600; letter-spacing: .04em; }
  .chat-drawer-sub   { color: rgba(255,255,255,.55); font-size: .68rem; }
  .chat-drawer-close {
    background: none; border: none; color: rgba(255,255,255,.6);
    cursor: pointer; font-size: 1.1rem; line-height: 1;
    padding: 0 .25rem;
    transition: color .15s;
  }
  .chat-drawer-close:hover { color: #fff; }

  .chat-msgs {
    flex: 1;
    overflow-y: auto;
    padding: .9rem .85rem;
    display: flex;
    flex-direction: column;
    gap: .6rem;
    scroll-behavior: smooth;
  }
  .chat-msgs::-webkit-scrollbar { width: 4px; }
  .chat-msgs::-webkit-scrollbar-thumb { background: #d8d2c8; border-radius: 4px; }

  .cmsg { display: flex; flex-direction: column; max-width: 82%; }
  .cmsg.bot  { align-self: flex-start; }
  .cmsg.user { align-self: flex-end;   }

  .cmsg-bubble {
    padding: .7rem 1rem;
    border-radius: 14px;
    font-size: .875rem;
    line-height: 1.6;
    white-space: pre-wrap;
  }
  .cmsg.bot  .cmsg-bubble { background: #fff; border: 1px solid #e5e0d8; color: #2c2c2c; border-bottom-left-radius: 4px; }
  .cmsg.user .cmsg-bubble { background: var(--navy, #0D1B3E); color: #fff; border-bottom-right-radius: 4px; }

  .cmsg-typing { display: flex; align-items: center; gap: 4px; padding: .55rem .8rem; }
  .cmsg-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: #b5b0a8;
    animation: dot-bounce .9s infinite ease-in-out;
  }
  .cmsg-dot:nth-child(2) { animation-delay: .18s; }
  .cmsg-dot:nth-child(3) { animation-delay: .36s; }
  @keyframes dot-bounce {
    0%,80%,100% { transform: translateY(0); }
    40%          { transform: translateY(-6px); }
  }

  .chat-input-wrap {
    display: flex;
    gap: .5rem;
    padding: .65rem .75rem;
    border-top: 1px solid #e5e0d8;
    background: #fff;
    flex-shrink: 0;
  }
  .chat-inp {
    flex: 1;
    border: 1px solid #ddd8d0;
    border-radius: 10px;
    padding: .6rem .9rem;
    font-size: .85rem;
    font-family: var(--sans, 'Inter', sans-serif);
    color: #1a1a1a;
    outline: none;
    background: #faf9f6;
    transition: border-color .15s;
  }
  .chat-inp:focus { border-color: var(--navy, #0D1B3E); }
  .chat-inp:disabled { opacity: .5; }
  .chat-send-btn {
    background: var(--navy, #0D1B3E);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: .6rem 1.1rem;
    font-size: .82rem;
    font-weight: 600;
    font-family: var(--sans, 'Inter', sans-serif);
    letter-spacing: .04em;
    cursor: pointer;
    transition: opacity .15s;
  }
  .chat-send-btn:disabled { opacity: .45; cursor: default; }
  .chat-send-btn:not(:disabled):hover { opacity: .85; }

  /* ── In-place result panel ── */
  .result-inplace {
    width: 100%;
    height: 100%;
    position: relative;
  }
  .result-inplace img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0 0 var(--radius,12px) var(--radius,12px);
    display: block;
  }
  .result-inplace-label {
    position: absolute;
    top: 10px; left: 10px;
    background: rgba(13,27,62,.75);
    color: #fff;
    font-size: .65rem;
    font-weight: 700;
    letter-spacing: .1em;
    padding: .25rem .6rem;
    border-radius: 6px;
    text-transform: uppercase;
  }
  .result-actions-inline {
    display: flex;
    gap: .5rem;
    padding: .75rem;
    flex-wrap: wrap;
    background: #fff;
    border-top: 1px solid #e5e0d8;
  }
  .result-action-btn {
    flex: 1;
    min-width: 80px;
    text-align: center;
    padding: .45rem .6rem;
    border-radius: 8px;
    font-size: .72rem;
    font-weight: 600;
    font-family: var(--sans, 'Inter', sans-serif);
    letter-spacing: .04em;
    text-decoration: none;
    transition: opacity .15s;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .result-action-btn.primary {
    background: var(--navy, #0D1B3E);
    color: #fff;
  }
  .result-action-btn.secondary {
    background: #f0ede8;
    color: var(--navy, #0D1B3E);
    border: 1px solid #ddd8d0;
  }
  .result-action-btn:hover { opacity: .8; }
`;

/* ─── Floating Chatbot Component ─── */
function FloatingChat({ dressId, dressName, resultReady }) {
  const [open, setOpen]           = useState(false);
  const [messages, setMessages]   = useState([
    { role: 'bot', text: resultReady
        ? `Great look! I'm your stylist — ask me anything about pairing with ${dressName}.`
        : `Hi! I'm your stylist 👋 Generate your try-on first, then I'll give you personalised styling tips for ${dressName}!`
    }
  ]);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const endRef = useRef(null);

  // Update welcome message once result is ready
  useEffect(() => {
    if (resultReady) {
      setMessages([{ role: 'bot', text: `Stunning! Ask me anything about styling your ${dressName} — shoes, bags, jewellery, occasions… I'm here! 💫` }]);
      setShowBadge(true);
    }
  }, [resultReady, dressName]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleOpen = () => { setOpen(true); setShowBadge(false); };

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/chat/ask`, { message: msg, dress_id: dressId });
      setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, something went wrong. Please try again!' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating bubble */}
      <button className="fab" onClick={() => open ? setOpen(false) : handleOpen()} title="Chat with your stylist">
        {open ? '✕' : '💬'}
        {!open && showBadge && <span className="fab-badge" />}
      </button>

      {/* Drawer */}
      {open && (
        <div className="chat-drawer">
          <div className="chat-drawer-head">
            <div className="chat-drawer-head-left">
              <div className="chat-avatar">✦</div>
              <div>
                <div className="chat-drawer-title">Your Stylist</div>
                <div className="chat-drawer-sub">Fashion · Accessories · Occasions</div>
              </div>
            </div>
            <button className="chat-drawer-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chat-msgs">
            {messages.map((m, i) => (
              <div className={`cmsg ${m.role}`} key={i}>
                <div className="cmsg-bubble">{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="cmsg bot">
                <div className="cmsg-bubble cmsg-typing">
                  <div className="cmsg-dot" />
                  <div className="cmsg-dot" />
                  <div className="cmsg-dot" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="chat-input-wrap">
            <input
              className="chat-inp"
              placeholder="Ask about shoes, bags, jewellery…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              disabled={loading}
            />
            <button className="chat-send-btn" onClick={send} disabled={loading || !input.trim()}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Main TryOn Page ─── */
export default function TryOn() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [dress,         setDress]         = useState(null);
  const [personFile,    setPersonFile]    = useState(null);
  const [personPreview, setPersonPreview] = useState(null);
  const [result,        setResult]        = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [status,        setStatus]        = useState('');
  const [error,         setError]         = useState('');
  const [recs,          setRecs]          = useState([]);

  // Inject chat styles once
  useEffect(() => {
    const tag = document.getElementById('fab-chat-styles');
    if (!tag) {
      const s = document.createElement('style');
      s.id = 'fab-chat-styles';
      s.textContent = chatStyles;
      document.head.appendChild(s);
    }
    return () => {
      // cleanup on unmount — removes styles when leaving this page
      document.getElementById('fab-chat-styles')?.remove();
    };
  }, []);

  useEffect(() => {
    axios.get(`${API}/api/dresses/${id}`)
      .then(r => setDress(r.data.data))
      .catch(() => navigate('/gallery'));
  }, [id, navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPersonFile(file);
    setPersonPreview(URL.createObjectURL(file));
    setResult(null);
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    setPersonFile(file);
    setPersonPreview(URL.createObjectURL(file));
    setResult(null);
    setError('');
  };

  const handleTryOn = async () => {
    if (!personFile) { setError('Please upload your photo first!'); return; }
    setLoading(true);
    setError('');
    setResult(null);

    const steps = [
      'Uploading your photo…',
      'Analysing body pose…',
      'Processing garment…',
      'Applying outfit with AI…',
      'Enhancing result…',
    ];
    let i = 0;
    setStatus(steps[0]);
    const interval = setInterval(() => {
      i = Math.min(i + 1, steps.length - 1);
      setStatus(steps[i]);
    }, 5000);

    try {
      const form = new FormData();
      form.append('person_image', personFile);
      form.append('dress_id', id);

      const res = await axios.post(`${API}/api/tryon`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 300000,
      });

      clearInterval(interval);
      setResult(res.data.result_image);
      setStatus('');

      const recRes = await axios.post(`${API}/api/chat/recommendations`, { dress_id: id });
      setRecs(recRes.data.data);

    } catch (err) {
      clearInterval(interval);
      setStatus('');
      const msg = err.response?.data?.message || err.message || 'Try-on failed';
      setError(err.response?.data?.retry ? msg + ' — Wait 30 seconds and try again.' : msg);
    } finally {
      setLoading(false);
    }
  };

  if (!dress) return (
    <div className="loading-screen">
      <div className="spinner" />
      <p>Loading outfit</p>
    </div>
  );

  return (
    <div className="tryon-page">

      {/* ── HEADER ── */}
      <div className="tryon-header">
        <button className="back-btn" onClick={() => navigate('/gallery')}>
          ← Back to Collection
        </button>
        <h1 className="tryon-header-title">
          Virtual Try-On — <span>{dress.name}</span>
        </h1>
      </div>

      {/* ── 3-COLUMN PANELS ── */}
      <div className="tryon-body">
        <div className="tryon-grid">

          {/* Column 1 — Your Photo */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-label">Your Photo</span>
              {personPreview && (
                <label className="change-photo-btn">
                  Change
                  <input type="file" accept="image/*" onChange={handleFileChange} style={{ display:'none' }} />
                </label>
              )}
            </div>
            <div className="panel-body" style={{ padding: 0 }}>
              {personPreview ? (
                <div className="person-preview">
                  <img src={personPreview} alt="You" />
                </div>
              ) : (
                <label
                  className="upload-area"
                  onDrop={handleDrop}
                  onDragOver={e => e.preventDefault()}
                >
                  <input type="file" accept="image/*" onChange={handleFileChange} style={{ display:'none' }} />
                  <div className="upload-icon">📷</div>
                  <div className="upload-title">Click or drag your photo</div>
                  <div className="upload-sub">Front-facing, full body works best</div>
                  <div className="upload-sub" style={{ fontSize: '.72rem' }}>JPG, PNG · Max 10MB</div>
                </label>
              )}
            </div>
          </div>

          {/* Column 2 — Selected Outfit */}
          <div className="panel">
            <div className="panel-header">
              <span className="panel-label">Selected Outfit</span>
            </div>
            <img
              className="garment-img"
              src={dress.image}
              alt={dress.name}
              onError={e => {
                e.target.src = `https://placehold.co/400x533/0D1B3E/FFFFFF?text=${encodeURIComponent(dress.name)}`;
              }}
            />
            <div className="garment-meta">
              <div className="garment-name">{dress.name}</div>
              <div className="garment-price">{dress.price}</div>
              <a href={dress.buyLink} target="_blank" rel="noreferrer" className="buy-now-btn">
                Buy Now
              </a>
            </div>
          </div>

          {/* Column 3 — Generate + Result (IN PLACE) */}
          <div className="panel" style={{ display:'flex', flexDirection:'column' }}>
            <div className="panel-header">
              <span className="panel-label">Result</span>
            </div>

            {/* Generate button bar */}
            <div className="generate-bar" style={{ padding:'.75rem', borderBottom:'1px solid #e5e0d8' }}>
              <button
                className="generate-btn"
                onClick={handleTryOn}
                disabled={loading || !personFile}
                style={{ width:'100%' }}
              >
                {loading ? (
                  <>
                    <div className="spinner" style={{ width:18, height:18, borderWidth:2, borderColor:'rgba(255,255,255,.3)', borderTopColor:'#fff' }} />
                    {status}
                  </>
                ) : result ? '✦ Regenerate' : '✦ Generate Try-On'}
              </button>

              {loading && (
                <div className="status-bar" style={{ marginTop:'.5rem' }}>
                  <p style={{ margin:0 }}><strong>{status}</strong> · Takes 15–60 seconds.</p>
                </div>
              )}

              {error && (
                <div className="error-bar" style={{ marginTop:'.5rem' }}>
                  <p style={{ margin:'0 0 .4rem' }}>{error}</p>
                  <button className="retry-btn" onClick={handleTryOn}>Retry</button>
                </div>
              )}
            </div>

            {/* ── IN-PLACE RESULT ── */}
            <div style={{ flex:1, display:'flex', flexDirection:'column', minHeight:320 }}>
              {result ? (
                <>
                  <div className="result-inplace" style={{ flex:1 }}>
                    <img src={result} alt="Try-on result" />
                    <div className="result-inplace-label">✦ AI Result</div>
                  </div>
                  <div className="result-actions-inline">
                    <a href={dress.buyLink} target="_blank" rel="noreferrer" className="result-action-btn primary">
                      Buy Now
                    </a>
                    <a href={`https://www.flipkart.com/search?q=${encodeURIComponent(dress.name)}`} target="_blank" rel="noreferrer" className="result-action-btn secondary">
                      Flipkart
                    </a>
                    <a href={result} download="my-tryon.png" className="result-action-btn secondary">
                      ↓ Download
                    </a>
                  </div>
                </>
              ) : (
                /* Empty state */
                <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem', textAlign:'center', opacity: loading ? .3 : .5 }}>
                  <div>
                    <div style={{ fontSize:'2rem', marginBottom:'.75rem' }}>✦</div>
                    <div style={{ fontFamily:'var(--serif)', fontSize:'1rem', color:'var(--steel)', marginBottom:'.4rem' }}>
                      {loading ? status : 'Your result will appear here'}
                    </div>
                    <div style={{ fontSize:'.72rem', color:'var(--border)', letterSpacing:'.05em' }}>
                      {loading ? 'Please wait…' : 'Upload photo & generate'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>{/* end tryon-grid */}
      </div>{/* end tryon-body */}

      {/* ── RECOMMENDATIONS (shown after result) ── */}
      {recs.length > 0 && (
        <div className="recs-section">
          <h2 className="recs-title">Complete the Look</h2>
          <div className="recs-grid">
            {recs.map((r, i) => (
              <div className="rec-card" key={i}>
                <div className="rec-category">{r.category}</div>
                <div className="rec-item">{r.item}</div>
                <div className="rec-reason">{r.reason}</div>
                <div className="rec-price">{r.price}</div>
                <a href={r.link} target="_blank" rel="noreferrer" className="rec-link">
                  Shop Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FLOATING CHAT BOT (only on this page) ── */}
      <FloatingChat
        dressId={id}
        dressName={dress.name}
        resultReady={!!result}
      />

    </div>
  );
}