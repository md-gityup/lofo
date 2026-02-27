import { useState } from "react";

const screens = {
  home: "home",
  finder_camera: "finder_camera",
  finder_done: "finder_done",
  loser_prompt: "loser_prompt",
  loser_waiting: "loser_waiting",
  match_found: "match_found",
  handoff: "handoff",
  reunion: "reunion",
};

const style = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=DM+Serif+Display:ital@0;1&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .lofo-app {
    font-family: 'DM Sans', sans-serif;
    background: #F8F7F4;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .phone {
    width: 375px;
    height: 780px;
    background: #FFFFFF;
    border-radius: 48px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 32px 80px rgba(25,25,45,0.12), 0 8px 24px rgba(25,25,45,0.08);
  }

  .screen {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    padding: 0;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
  }

  .screen.active {
    opacity: 1;
    pointer-events: all;
  }

  .status-bar {
    height: 44px;
    padding: 14px 24px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  .status-time {
    font-size: 15px;
    font-weight: 500;
    color: #19192D;
    letter-spacing: -0.3px;
  }

  .status-icons {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .status-dot {
    width: 16px;
    height: 8px;
    background: #19192D;
    border-radius: 2px;
    opacity: 0.7;
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 32px 28px 40px;
    overflow: hidden;
  }

  .wordmark {
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    font-size: 17px;
    letter-spacing: 0.08em;
    color: #19192D;
    text-transform: uppercase;
  }

  /* HOME */
  .home-top {
    margin-top: 48px;
  }

  .home-greeting {
    font-family: 'DM Serif Display', serif;
    font-size: 38px;
    line-height: 1.1;
    color: #19192D;
    margin-bottom: 10px;
  }

  .home-sub {
    font-size: 15px;
    color: #8A8A9A;
    font-weight: 300;
    line-height: 1.5;
  }

  .home-actions {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .btn-primary {
    background: #19192D;
    color: #FFFFFF;
    border: none;
    border-radius: 16px;
    padding: 20px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 400;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: opacity 0.15s;
    letter-spacing: -0.2px;
  }

  .btn-primary:hover { opacity: 0.88; }

  .btn-secondary {
    background: transparent;
    color: #19192D;
    border: 1.5px solid #E4E3DF;
    border-radius: 16px;
    padding: 20px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 400;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: border-color 0.15s, background 0.15s;
    letter-spacing: -0.2px;
  }

  .btn-secondary:hover { background: #F8F7F4; border-color: #C8C7C2; }

  .btn-label { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
  .btn-main { font-size: 16px; }
  .btn-hint { font-size: 12px; opacity: 0.5; font-weight: 300; }
  .btn-arrow { font-size: 18px; opacity: 0.4; }

  .home-footer {
    margin-top: 28px;
    text-align: center;
    font-size: 12px;
    color: #C0BFBA;
    font-weight: 300;
  }

  /* CAMERA SCREEN */
  .camera-view {
    flex: 1;
    background: #19192D;
    margin: -32px -28px 0;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    padding: 40px 28px;
  }

  .camera-label {
    color: rgba(255,255,255,0.5);
    font-size: 13px;
    font-weight: 300;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin-bottom: 32px;
  }

  .camera-subject {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -60%);
    text-align: center;
  }

  .camera-emoji {
    font-size: 80px;
    display: block;
    margin-bottom: 12px;
  }

  .camera-geobar {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.08);
    border-radius: 20px;
    padding: 8px 14px;
    color: rgba(255,255,255,0.6);
    font-size: 12px;
    margin-bottom: 20px;
  }

  .geo-dot {
    width: 6px;
    height: 6px;
    background: #4ADE80;
    border-radius: 50%;
  }

  .shutter {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: #FFFFFF;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.1s;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  }

  .shutter:hover { transform: scale(0.96); }
  .shutter-inner {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: #FFFFFF;
    border: 2px solid #E0E0E0;
  }

  /* FINDER DONE */
  .done-icon {
    width: 64px;
    height: 64px;
    background: #F0FDF4;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    margin-bottom: 28px;
    margin-top: 48px;
  }

  .done-title {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: #19192D;
    line-height: 1.15;
    margin-bottom: 12px;
  }

  .done-sub {
    font-size: 15px;
    color: #8A8A9A;
    font-weight: 300;
    line-height: 1.6;
    margin-bottom: 40px;
  }

  .item-preview {
    background: #F8F7F4;
    border-radius: 16px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 16px;
  }

  .item-thumb {
    width: 48px;
    height: 48px;
    background: #E4E3DF;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
  }

  .item-info { flex: 1; }
  .item-title { font-size: 14px; font-weight: 500; color: #19192D; margin-bottom: 3px; }
  .item-meta { font-size: 12px; color: #8A8A9A; font-weight: 300; }

  .tag-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 32px;
  }

  .tag {
    background: #F0F0F8;
    color: #19192D;
    font-size: 12px;
    padding: 5px 12px;
    border-radius: 20px;
    font-weight: 400;
  }

  .btn-full {
    width: 100%;
    background: #19192D;
    color: #FFFFFF;
    border: none;
    border-radius: 16px;
    padding: 18px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 400;
    cursor: pointer;
    transition: opacity 0.15s;
    margin-top: auto;
  }

  .btn-full:hover { opacity: 0.88; }

  /* LOSER PROMPT */
  .prompt-label {
    font-size: 13px;
    color: #8A8A9A;
    font-weight: 300;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin-top: 40px;
    margin-bottom: 20px;
  }

  .prompt-title {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: #19192D;
    line-height: 1.15;
    margin-bottom: 32px;
  }

  .prompt-input {
    background: #F8F7F4;
    border: 1.5px solid transparent;
    border-radius: 16px;
    padding: 18px 18px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    color: #19192D;
    width: 100%;
    resize: none;
    height: 120px;
    line-height: 1.6;
    font-weight: 300;
    outline: none;
    transition: border-color 0.15s;
  }

  .prompt-input:focus { border-color: #19192D; }
  .prompt-input::placeholder { color: #C0BFBA; }

  .prompt-meta {
    margin-top: 12px;
    display: flex;
    gap: 10px;
  }

  .meta-chip {
    background: #F0F0F8;
    border-radius: 20px;
    padding: 6px 12px;
    font-size: 12px;
    color: #19192D;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  /* WAITING */
  .waiting-visual {
    margin-top: 48px;
    margin-bottom: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .pulse-ring {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    border: 2px solid #19192D;
    opacity: 0.12;
    position: absolute;
    animation: pulse 2.4s ease-out infinite;
  }

  .pulse-ring:nth-child(2) { animation-delay: 0.8s; }
  .pulse-ring:nth-child(3) { animation-delay: 1.6s; }

  @keyframes pulse {
    0% { transform: scale(0.6); opacity: 0.15; }
    100% { transform: scale(1.8); opacity: 0; }
  }

  .pulse-center {
    width: 64px;
    height: 64px;
    background: #19192D;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    position: relative;
    z-index: 1;
  }

  .waiting-title {
    font-family: 'DM Serif Display', serif;
    font-size: 30px;
    color: #19192D;
    line-height: 1.2;
    margin-bottom: 12px;
    text-align: center;
  }

  .waiting-sub {
    font-size: 14px;
    color: #8A8A9A;
    font-weight: 300;
    line-height: 1.6;
    text-align: center;
    margin-bottom: 40px;
  }

  .status-pill {
    background: #F8F7F4;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .pill-icon { font-size: 16px; }
  .pill-text { font-size: 13px; color: #8A8A9A; font-weight: 300; }
  .pill-text strong { color: #19192D; font-weight: 500; }

  /* MATCH */
  .match-banner {
    background: #19192D;
    margin: -44px -28px 0;
    padding: 52px 28px 28px;
    position: relative;
  }

  .match-eyebrow {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
    margin-bottom: 8px;
    font-weight: 400;
  }

  .match-headline {
    font-family: 'DM Serif Display', serif;
    font-size: 34px;
    color: #FFFFFF;
    line-height: 1.1;
  }

  .match-score {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .score-bar-bg {
    flex: 1;
    height: 3px;
    background: rgba(255,255,255,0.15);
    border-radius: 2px;
    overflow: hidden;
  }

  .score-bar-fill {
    height: 100%;
    width: 91%;
    background: #FFFFFF;
    border-radius: 2px;
  }

  .score-label {
    font-size: 12px;
    color: rgba(255,255,255,0.5);
    white-space: nowrap;
  }

  .match-card {
    background: #F8F7F4;
    border-radius: 16px;
    padding: 16px;
    margin-top: 20px;
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }

  .match-thumb {
    width: 52px;
    height: 52px;
    background: #E4E3DF;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    flex-shrink: 0;
  }

  .match-info { flex: 1; }
  .match-item-name { font-size: 15px; font-weight: 500; color: #19192D; margin-bottom: 4px; }
  .match-detail { font-size: 12px; color: #8A8A9A; font-weight: 300; line-height: 1.5; }

  .match-reasons {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .reason {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #8A8A9A;
    font-weight: 300;
  }

  .reason-check {
    width: 18px;
    height: 18px;
    background: #19192D;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 9px;
    flex-shrink: 0;
  }

  .match-actions {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  /* HANDOFF */
  .handoff-title {
    font-family: 'DM Serif Display', serif;
    font-size: 30px;
    color: #19192D;
    line-height: 1.2;
    margin-top: 36px;
    margin-bottom: 8px;
  }

  .handoff-sub {
    font-size: 14px;
    color: #8A8A9A;
    font-weight: 300;
    margin-bottom: 28px;
  }

  .option-card {
    border: 1.5px solid #E4E3DF;
    border-radius: 16px;
    padding: 18px 18px;
    margin-bottom: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 14px;
    transition: border-color 0.15s, background 0.15s;
  }

  .option-card:hover { border-color: #19192D; background: #FAFAF8; }
  .option-card.selected { border-color: #19192D; background: #FAFAF8; }

  .option-icon {
    width: 44px;
    height: 44px;
    background: #F0F0F8;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .option-text { flex: 1; }
  .option-title { font-size: 14px; font-weight: 500; color: #19192D; margin-bottom: 2px; }
  .option-desc { font-size: 12px; color: #8A8A9A; font-weight: 300; }
  .option-price { font-size: 12px; color: #19192D; font-weight: 500; }

  /* REUNION */
  .reunion-screen {
    background: #19192D;
  }

  .reunion-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 28px 48px;
    text-align: center;
  }

  .reunion-emoji { font-size: 72px; margin-bottom: 28px; }

  .reunion-title {
    font-family: 'DM Serif Display', serif;
    font-size: 36px;
    color: #FFFFFF;
    line-height: 1.1;
    margin-bottom: 12px;
  }

  .reunion-sub {
    font-size: 15px;
    color: rgba(255,255,255,0.4);
    font-weight: 300;
    line-height: 1.6;
    margin-bottom: 48px;
  }

  .tip-card {
    background: rgba(255,255,255,0.06);
    border-radius: 20px;
    padding: 24px;
    width: 100%;
    margin-bottom: 16px;
  }

  .tip-label {
    font-size: 12px;
    color: rgba(255,255,255,0.35);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 16px;
  }

  .tip-amounts {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
    justify-content: center;
  }

  .tip-btn {
    flex: 1;
    background: rgba(255,255,255,0.08);
    border: 1.5px solid transparent;
    border-radius: 12px;
    padding: 12px 8px;
    color: #FFFFFF;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 400;
    cursor: pointer;
    transition: all 0.15s;
  }

  .tip-btn:hover, .tip-btn.selected {
    background: rgba(255,255,255,0.14);
    border-color: rgba(255,255,255,0.25);
  }

  .tip-charity {
    font-size: 12px;
    color: rgba(255,255,255,0.35);
    text-align: center;
    cursor: pointer;
  }

  .tip-charity span { text-decoration: underline; color: rgba(255,255,255,0.5); }

  .btn-light {
    width: 100%;
    background: #FFFFFF;
    color: #19192D;
    border: none;
    border-radius: 16px;
    padding: 18px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.15s;
  }

  .btn-light:hover { opacity: 0.9; }

  /* NAV */
  .back-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 14px;
    color: #8A8A9A;
    font-family: 'DM Sans', sans-serif;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0;
    font-weight: 300;
  }

  .back-btn:hover { color: #19192D; }

  .nav-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0;
  }

  .screen-nav {
    height: 44px;
    padding: 0 24px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  /* FLOW INDICATOR */
  .flow-tabs {
    display: flex;
    background: #F0EFEc;
    border-radius: 10px;
    padding: 3px;
    margin-bottom: 32px;
  }

  .flow-tab {
    flex: 1;
    background: none;
    border: none;
    border-radius: 8px;
    padding: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: #8A8A9A;
    cursor: pointer;
    font-weight: 400;
    transition: all 0.15s;
  }

  .flow-tab.active {
    background: #FFFFFF;
    color: #19192D;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  }
`;

export default function LOFOMockup() {
  const [screen, setScreen] = useState(screens.home);
  const [selectedOption, setSelectedOption] = useState("uber");
  const [selectedTip, setSelectedTip] = useState("10");

  const go = (s) => setScreen(s);

  return (
    <>
      <style>{style}</style>
      <div className="lofo-app">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>

          {/* Screen labels */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", maxWidth: 420 }}>
            {[
              ["home", "Home"],
              ["finder_camera", "Finder →"],
              ["finder_done", "Posted ✓"],
              ["loser_prompt", "Lost →"],
              ["loser_waiting", "Waiting…"],
              ["match_found", "Match! 🎯"],
              ["handoff", "Handoff"],
              ["reunion", "Reunion 🎉"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => go(key)}
                style={{
                  background: screen === key ? "#19192D" : "#FFFFFF",
                  color: screen === key ? "#FFFFFF" : "#19192D",
                  border: "1.5px solid " + (screen === key ? "#19192D" : "#E4E3DF"),
                  borderRadius: 20,
                  padding: "6px 14px",
                  fontSize: 12,
                  fontFamily: "DM Sans, sans-serif",
                  cursor: "pointer",
                  fontWeight: 400,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="phone">

            {/* HOME */}
            <div className={`screen ${screen === screens.home ? "active" : ""}`}>
              <div className="status-bar">
                <span className="status-time">9:41</span>
                <div className="status-icons">
                  <div className="status-dot" style={{ width: 10, height: 8, borderRadius: "1px" }} />
                  <div className="status-dot" style={{ width: 14, height: 8 }} />
                </div>
              </div>
              <div className="content">
                <span className="wordmark">LOFO.AI</span>
                <div className="home-top">
                  <div className="home-greeting">Lost something?<br />Found something?</div>
                  <div className="home-sub">Ten seconds. That's all it takes.</div>
                </div>
                <div className="home-actions">
                  <button className="btn-primary" onClick={() => go(screens.finder_camera)}>
                    <div className="btn-label">
                      <span className="btn-main">I found something</span>
                      <span className="btn-hint">Snap a photo, done</span>
                    </div>
                    <span className="btn-arrow">→</span>
                  </button>
                  <button className="btn-secondary" onClick={() => go(screens.loser_prompt)}>
                    <div className="btn-label">
                      <span className="btn-main">I lost something</span>
                      <span className="btn-hint">Describe it, we'll look</span>
                    </div>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
                <div className="home-footer">247 items returned this week</div>
              </div>
            </div>

            {/* FINDER CAMERA */}
            <div className={`screen ${screen === screens.finder_camera ? "active" : ""}`}>
              <div className="status-bar" style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
                <button className="back-btn" style={{ color: "rgba(255,255,255,0.6)" }} onClick={() => go(screens.home)}>← Back</button>
                <span className="status-time" style={{ color: "#FFFFFF" }}>9:41</span>
              </div>
              <div className="camera-view">
                <div className="camera-subject">
                  <span className="camera-emoji">👜</span>
                </div>
                <div className="camera-label">Point at what you found</div>
                <div className="camera-geobar">
                  <div className="geo-dot" />
                  Lincoln Park · Chicago
                </div>
                <button className="shutter" onClick={() => go(screens.finder_done)}>
                  <div className="shutter-inner" />
                </button>
              </div>
            </div>

            {/* FINDER DONE */}
            <div className={`screen ${screen === screens.finder_done ? "active" : ""}`}>
              <div className="status-bar">
                <span className="status-time">9:41</span>
              </div>
              <div className="content">
                <div className="done-icon">✓</div>
                <div className="done-title">Nice one.<br />We've got it.</div>
                <div className="done-sub">AI is matching your find against lost reports nearby. We'll notify you if there's a match.</div>

                <div className="item-preview">
                  <div className="item-thumb">👜</div>
                  <div className="item-info">
                    <div className="item-title">Brown leather handbag</div>
                    <div className="item-meta">Lincoln Park · just now · 0.0 mi</div>
                  </div>
                </div>

                <div className="tag-row">
                  {["Brown", "Leather", "Handbag", "Gold clasp", "Medium"].map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <button className="btn-full" onClick={() => go(screens.home)}>Done</button>
              </div>
            </div>

            {/* LOSER PROMPT */}
            <div className={`screen ${screen === screens.loser_prompt ? "active" : ""}`}>
              <div className="status-bar">
                <button className="back-btn" onClick={() => go(screens.home)}>← Back</button>
                <span className="status-time">9:41</span>
              </div>
              <div className="content">
                <div className="prompt-label">Lost something</div>
                <div className="prompt-title">What happened?</div>
                <textarea
                  className="prompt-input"
                  defaultValue="Left my brown leather handbag at the park near the fountain around 2pm today"
                />
                <div className="prompt-meta">
                  <div className="meta-chip">📍 Lincoln Park</div>
                  <div className="meta-chip">🕑 Today, 2:00 PM</div>
                </div>
                <button className="btn-full" style={{ marginTop: 24 }} onClick={() => go(screens.loser_waiting)}>
                  Start looking →
                </button>
              </div>
            </div>

            {/* LOSER WAITING */}
            <div className={`screen ${screen === screens.loser_waiting ? "active" : ""}`}>
              <div className="status-bar">
                <span className="status-time">9:41</span>
                <span className="wordmark" style={{ fontSize: 13 }}>LOFO.AI</span>
              </div>
              <div className="content">
                <div className="waiting-visual">
                  <div style={{ position: "relative", width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div className="pulse-ring" />
                    <div className="pulse-ring" />
                    <div className="pulse-ring" />
                    <div className="pulse-center">🔍</div>
                  </div>
                </div>
                <div className="waiting-title">Looking for<br />your bag</div>
                <div className="waiting-sub">We're scanning nearby finds.<br />You'll feel your phone when we find something.</div>

                <div className="status-pill">
                  <span className="pill-icon">📍</span>
                  <span className="pill-text">Searching within <strong>0.5 mi</strong> of Lincoln Park</span>
                </div>
                <div className="status-pill">
                  <span className="pill-icon">🕑</span>
                  <span className="pill-text">Window: <strong>Today, 1–4 PM</strong></span>
                </div>
                <div className="status-pill">
                  <span className="pill-icon">✦</span>
                  <span className="pill-text">Matching <strong>14 nearby finds</strong> now</span>
                </div>

                <button className="btn-full" style={{ marginTop: "auto" }} onClick={() => go(screens.match_found)}>
                  Simulate match →
                </button>
              </div>
            </div>

            {/* MATCH FOUND */}
            <div className={`screen ${screen === screens.match_found ? "active" : ""}`}>
              <div className="status-bar" style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
                <span className="status-time" style={{ color: "#FFFFFF" }}>9:41</span>
              </div>
              <div className="match-banner">
                <div className="match-eyebrow">Match found</div>
                <div className="match-headline">We found<br />your bag.</div>
                <div className="match-score">
                  <div className="score-bar-bg"><div className="score-bar-fill" /></div>
                  <span className="score-label">91% confidence</span>
                </div>
              </div>
              <div className="content" style={{ paddingTop: 0 }}>
                <div className="match-card">
                  <div className="match-thumb">👜</div>
                  <div className="match-info">
                    <div className="match-item-name">Brown leather handbag</div>
                    <div className="match-detail">Found at Lincoln Park · 0.3 mi away · 14 min ago</div>
                  </div>
                </div>

                <div className="match-reasons">
                  {["Location matches (0.3 mi)", "Time window matches", "Color & material match", "Size matches"].map(r => (
                    <div key={r} className="reason">
                      <div className="reason-check">✓</div>
                      {r}
                    </div>
                  ))}
                </div>

                <div className="match-actions">
                  <button className="btn-full" onClick={() => go(screens.handoff)}>
                    This is mine — get it back →
                  </button>
                  <button style={{ background: "none", border: "none", color: "#8A8A9A", fontSize: 13, cursor: "pointer", fontFamily: "DM Sans, sans-serif", padding: "8px 0", fontWeight: 300 }}>
                    Not my item
                  </button>
                </div>
              </div>
            </div>

            {/* HANDOFF */}
            <div className={`screen ${screen === screens.handoff ? "active" : ""}`}>
              <div className="status-bar">
                <button className="back-btn" onClick={() => go(screens.match_found)}>← Back</button>
                <span className="status-time">9:41</span>
              </div>
              <div className="content">
                <div className="handoff-title">How do you want it back?</div>
                <div className="handoff-sub">0.3 miles away · Lincoln Park</div>

                {[
                  { id: "uber", icon: "🚗", title: "Uber delivery", desc: "Arrives in ~12 min", price: "$6" },
                  { id: "meet", icon: "🤝", title: "Meet nearby", desc: "Lincoln Park Café · 10 min walk", price: "Free" },
                  { id: "ship", icon: "📦", title: "Ship it", desc: "Prepaid label · 2–3 days", price: "$4" },
                ].map(opt => (
                  <div
                    key={opt.id}
                    className={`option-card ${selectedOption === opt.id ? "selected" : ""}`}
                    onClick={() => setSelectedOption(opt.id)}
                  >
                    <div className="option-icon">{opt.icon}</div>
                    <div className="option-text">
                      <div className="option-title">{opt.title}</div>
                      <div className="option-desc">{opt.desc}</div>
                    </div>
                    <div className="option-price">{opt.price}</div>
                  </div>
                ))}

                <button className="btn-full" onClick={() => go(screens.reunion)}>
                  Confirm →
                </button>
              </div>
            </div>

            {/* REUNION */}
            <div className={`screen reunion-screen ${screen === screens.reunion ? "active" : ""}`}>
              <div className="status-bar">
                <span className="status-time" style={{ color: "#FFFFFF", opacity: 0.4 }}>9:41</span>
              </div>
              <div className="reunion-content">
                <div className="reunion-emoji">🎉</div>
                <div className="reunion-title">Your bag<br />is on its way.</div>
                <div className="reunion-sub">A stranger did something kind today.<br />Want to say thank you?</div>

                <div className="tip-card">
                  <div className="tip-label">Send a tip</div>
                  <div className="tip-amounts">
                    {["5", "10", "20"].map(amt => (
                      <button
                        key={amt}
                        className={`tip-btn ${selectedTip === amt ? "selected" : ""}`}
                        onClick={() => setSelectedTip(amt)}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                  <div className="tip-charity">or <span>donate to charity instead</span></div>
                </div>

                <button className="btn-light">Send ${selectedTip} thank you →</button>
                <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.25)", fontSize: 13, cursor: "pointer", fontFamily: "DM Sans, sans-serif", padding: "16px 0", fontWeight: 300 }}>
                  Skip for now
                </button>
              </div>
            </div>

          </div>

          <div style={{ fontSize: 11, color: "#C0BFBA", fontFamily: "DM Sans, sans-serif", textAlign: "center", fontWeight: 300 }}>
            Tap the buttons above to navigate between screens
          </div>
        </div>
      </div>
    </>
  );
}
