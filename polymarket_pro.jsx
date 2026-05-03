import { useState } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(99,102,241,0.3)} 50%{box-shadow:0 0 50px rgba(99,102,241,0.6)} }
  @keyframes scan { 0%{transform:translateX(-100%)} 100%{transform:translateX(400%)} }
  .btn { transition: all 0.15s; }
  .btn:hover:not(:disabled) { transform: scale(1.02); }
  .btn:active:not(:disabled) { transform: scale(0.97); }
`;

const MARKETS = [
  { question:"Will BTC close above $100K before July 2026?", yes:58, vol:"$2.4M", cat:"Crypto", end:"July 2026" },
  { question:"Will the Fed cut rates in June 2026?", yes:44, vol:"$1.8M", cat:"Finance", end:"June 2026" },
  { question:"Will Donald Trump be impeached in 2026?", yes:8, vol:"$3.2M", cat:"Politics", end:"Dec 2026" },
  { question:"Will ETH reach $5000 in 2026?", yes:31, vol:"$980K", cat:"Crypto", end:"Dec 2026" },
  { question:"Will Apple release AI glasses in 2026?", yes:71, vol:"$1.2M", cat:"Tech", end:"Dec 2026" },
  { question:"Will Real Madrid win Champions League 2026?", yes:28, vol:"$870K", cat:"Sports", end:"May 2026" },
  { question:"Will S&P 500 reach 6500 before August 2026?", yes:55, vol:"$3.1M", cat:"Finance", end:"Aug 2026" },
  { question:"Will Solana flip Ethereum by market cap?", yes:19, vol:"$650K", cat:"Crypto", end:"Dec 2026" },
  { question:"Will there be a US recession in 2026?", yes:35, vol:"$4.2M", cat:"Finance", end:"Dec 2026" },
  { question:"Will France win FIFA World Cup 2026?", yes:14, vol:"$1.5M", cat:"Sports", end:"July 2026" },
  { question:"Will OpenAI release GPT-5 in 2026?", yes:78, vol:"$760K", cat:"Tech", end:"Dec 2026" },
  { question:"Will Elon Musk leave DOGE by end of 2026?", yes:62, vol:"$890K", cat:"Politics", end:"Dec 2026" },
];

function Setup({ onSave }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  function save() {
    if (!key.trim().startsWith("sk-ant-")) { setErr("Clé invalide — doit commencer par sk-ant-..."); return; }
    onSave(key.trim());
  }
  return (
    <div style={{ minHeight:"100vh", background:"#020617", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", fontFamily:"'Space Grotesk', sans-serif" }}>
      <style>{CSS}</style>
      <div style={{ width:"100%", maxWidth:"380px" }}>
        <div style={{ textAlign:"center", marginBottom:"36px" }}>
          <div style={{ width:"70px", height:"70px", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius:"20px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"32px", margin:"0 auto 16px", animation:"glow 3s infinite" }}>🎯</div>
          <h1 style={{ color:"#f8fafc", fontSize:"26px", fontWeight:"700", letterSpacing:"-0.5px" }}>Poly<span style={{color:"#6366f1"}}>Pro</span></h1>
          <p style={{ color:"#475569", fontSize:"12px", marginTop:"6px", fontFamily:"'JetBrains Mono', monospace" }}>Le meilleur pari du moment, toujours</p>
        </div>
        <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:"20px", padding:"28px" }}>
          <h2 style={{ color:"#f1f5f9", fontSize:"15px", fontWeight:"700", marginBottom:"6px" }}>Ta clé API Claude</h2>
          <p style={{ color:"#475569", fontSize:"12px", lineHeight:1.6, marginBottom:"22px" }}>
            Récupère-la sur <span style={{color:"#6366f1"}}>platform.claude.com</span> → API Keys
          </p>
          <div style={{ position:"relative", marginBottom:"12px" }}>
            <input type={show?"text":"password"} value={key} onChange={e=>{setKey(e.target.value);setErr("");}} placeholder="sk-ant-api03-..."
              style={{ width:"100%", background:"#020617", border:"1px solid #1e293b", borderRadius:"10px", padding:"12px 44px 12px 14px", color:"#f1f5f9", fontSize:"12px", fontFamily:"'JetBrains Mono', monospace", outline:"none" }} />
            <button onClick={()=>setShow(!show)} style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:"14px" }}>{show?"🙈":"👁️"}</button>
          </div>
          {err && <p style={{ color:"#ef4444", fontSize:"11px", marginBottom:"10px" }}>⚠️ {err}</p>}
          <button onClick={save} className="btn" style={{ width:"100%", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", border:"none", borderRadius:"10px", color:"white", fontSize:"15px", fontWeight:"700", padding:"13px", cursor:"pointer" }}>
            Lancer 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

function BetCard({ bet }) {
  const isYes = bet.decision === "YES";
  const confColor = bet.confidence === "HIGH" ? "#10b981" : bet.confidence === "MEDIUM" ? "#f59e0b" : "#ef4444";
  const confBg = bet.confidence === "HIGH" ? "#052e16" : bet.confidence === "MEDIUM" ? "#1a0f00" : "#1a0a0a";
  const confBorder = bet.confidence === "HIGH" ? "#166534" : bet.confidence === "MEDIUM" ? "#92400e" : "#991b1b";

  return (
    <div style={{ animation:"fadeUp 0.5s ease", background:"#0f172a", border:"1px solid #1e293b", borderRadius:"20px", overflow:"hidden" }}>
      {/* Top badge */}
      <div style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)", padding:"10px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ color:"white", fontSize:"11px", fontWeight:"700", fontFamily:"'JetBrains Mono', monospace", letterSpacing:"1px" }}>🎯 MEILLEUR PARI DU MOMENT</span>
        <span style={{ color:"rgba(255,255,255,0.6)", fontSize:"10px", fontFamily:"'JetBrains Mono', monospace" }}>{bet.cat}</span>
      </div>

      <div style={{ padding:"24px" }}>
        {/* Question */}
        <p style={{ color:"#f1f5f9", fontSize:"16px", fontWeight:"600", lineHeight:1.4, marginBottom:"20px" }}>{bet.question}</p>

        {/* Cotes */}
        <div style={{ display:"flex", gap:"10px", marginBottom:"20px" }}>
          <div style={{ flex:1, background: isYes ? "#052e16" : "#0f172a", border:`2px solid ${isYes ? "#16a34a" : "#1e293b"}`, borderRadius:"12px", padding:"14px", textAlign:"center" }}>
            <div style={{ color: isYes ? "#4ade80" : "#334155", fontSize:"24px", fontWeight:"700", fontFamily:"'JetBrains Mono', monospace" }}>{bet.yes}%</div>
            <div style={{ color: isYes ? "#16a34a" : "#334155", fontSize:"11px", fontFamily:"'JetBrains Mono', monospace", marginTop:"2px" }}>YES {isYes ? "← TU PARIES" : ""}</div>
          </div>
          <div style={{ flex:1, background: !isYes ? "#1a0a0a" : "#0f172a", border:`2px solid ${!isYes ? "#dc2626" : "#1e293b"}`, borderRadius:"12px", padding:"14px", textAlign:"center" }}>
            <div style={{ color: !isYes ? "#f87171" : "#334155", fontSize:"24px", fontWeight:"700", fontFamily:"'JetBrains Mono', monospace" }}>{100-bet.yes}%</div>
            <div style={{ color: !isYes ? "#dc2626" : "#334155", fontSize:"11px", fontFamily:"'JetBrains Mono', monospace", marginTop:"2px" }}>NO {!isYes ? "← TU PARIES" : ""}</div>
          </div>
        </div>

        {/* Verdict principal */}
        <div style={{ background: confBg, border:`1px solid ${confBorder}`, borderRadius:"14px", padding:"18px", marginBottom:"16px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
            <span style={{ color:"#64748b", fontSize:"11px", fontFamily:"'JetBrains Mono', monospace", textTransform:"uppercase", letterSpacing:"1px" }}>Décision Claude</span>
            <span style={{ color: confColor, background: confColor+"22", fontSize:"11px", padding:"3px 10px", borderRadius:"6px", fontFamily:"'JetBrains Mono', monospace" }}>{bet.confidence}</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ color: isYes ? "#4ade80" : "#f87171", fontSize:"36px", fontWeight:"800", fontFamily:"'JetBrains Mono', monospace", lineHeight:1 }}>{bet.decision}</div>
              <div style={{ color:"#475569", fontSize:"12px", marginTop:"4px" }}>Date fin: {bet.end}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ color:"#475569", fontSize:"11px", fontFamily:"'JetBrains Mono', monospace", marginBottom:"3px" }}>MISE SUGGÉRÉE</div>
              <div style={{ color:"#f1f5f9", fontSize:"28px", fontWeight:"700", fontFamily:"'JetBrains Mono', monospace" }}>€{bet.amount}</div>
              <div style={{ color:"#475569", fontSize:"11px" }}>sur {bet.volume} de volume</div>
            </div>
          </div>
        </div>

        {/* Analyse */}
        <div style={{ background:"#020617", border:"1px solid #1e293b", borderRadius:"12px", padding:"14px", marginBottom:"12px" }}>
          <div style={{ color:"#6366f1", fontSize:"10px", fontFamily:"'JetBrains Mono', monospace", marginBottom:"6px" }}>📋 POURQUOI CE PARI ?</div>
          <p style={{ color:"#94a3b8", fontSize:"13px", lineHeight:1.6 }}>{bet.reasoning}</p>
        </div>

        <div style={{ background:"#020617", border:"1px solid #1e293b", borderRadius:"12px", padding:"14px" }}>
          <div style={{ color:"#6366f1", fontSize:"10px", fontFamily:"'JetBrains Mono', monospace", marginBottom:"6px" }}>⚡ EDGE DÉTECTÉ</div>
          <p style={{ color:"#94a3b8", fontSize:"13px", lineHeight:1.6 }}>{bet.edge}</p>
        </div>

        {/* CTA */}
        <div style={{ marginTop:"16px", background:"#0a0a14", border:"1px solid #1e293b", borderRadius:"12px", padding:"14px" }}>
          <div style={{ color:"#f59e0b", fontSize:"11px", fontFamily:"'JetBrains Mono', monospace", marginBottom:"6px" }}>📌 COMMENT PARIER</div>
          <p style={{ color:"#475569", fontSize:"12px", lineHeight:1.6 }}>
            1. Va sur <span style={{color:"#6366f1"}}>polymarket.com</span><br/>
            2. Cherche: <span style={{color:"#f1f5f9", fontWeight:"600"}}>"{bet.question.slice(0,30)}..."</span><br/>
            3. Clique <span style={{color: isYes?"#4ade80":"#f87171", fontWeight:"700"}}>{bet.decision}</span> → Mets <span style={{color:"#f1f5f9", fontWeight:"700"}}>€{bet.amount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function App2({ apiKey, onLogout }) {
  const [loading, setLoading] = useState(false);
  const [bet, setBet] = useState(null);
  const [budget, setBudget] = useState(200);
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(false);

  async function findBestBet() {
    setLoading(true); setBet(null); setDone(false);
    setStatus("🔍 Analyse de tous les marchés...");

    const list = MARKETS.map((m,i) => `${i+1}. [${m.cat}] "${m.question}" | YES:${m.yes}% NO:${100-m.yes}% | Vol:${m.vol} | Fin:${m.end}`).join("\n");

    try {
      setStatus("🧠 Claude cherche le meilleur pari...");
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "x-api-key":apiKey, "anthropic-version":"2023-06-01" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          messages:[{ role:"user", content:`Tu es un expert trader Polymarket avec 5 ans d'expérience. Analyse ces marchés et trouve LE SEUL meilleur pari à faire maintenant.

MARCHÉS:
${list}

BUDGET: $${budget} USDC

MISSION: Trouve le pari avec le meilleur ratio risque/récompense. Cherche où le marché se trompe. Sois précis et confiant comme un vrai pro.

Réponds UNIQUEMENT en JSON valide sans markdown:
{"question":"question exacte du marché","market_index":0,"decision":"YES ou NO","yes_price":58,"confidence":"HIGH ou MEDIUM ou LOW","amount":25,"cat":"catégorie","end":"date fin","vol":"volume","reasoning":"explication claire en français pourquoi ce pari est le meilleur (3-4 phrases)","edge":"en quoi le marché sous-estime ou surestime cette probabilité (2-3 phrases)"}`
          }]
        })
      });

      const data = await res.json();
      if (data.error) { setStatus("❌ Erreur: "+data.error.message); setLoading(false); return; }

      const text = data.content?.find(b=>b.type==="text")?.text||"";
      let parsed;
      try { parsed = JSON.parse(text.replace(/```json|```/g,"").trim()); }
      catch { setStatus("❌ Erreur parsing. Réessaie."); setLoading(false); return; }

      // Enrich with market data
      const market = MARKETS[parsed.market_index] || MARKETS.find(m=>m.question.includes(parsed.question?.slice(0,20))) || MARKETS[0];
      setBet({
        ...parsed,
        question: market.question,
        yes: market.yes,
        vol: market.vol,
        end: market.end,
        cat: market.cat,
      });
      setStatus("");
      setDone(true);
    } catch(e) {
      setStatus("❌ Erreur réseau: "+e.message);
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight:"100vh", background:"#020617", fontFamily:"'Space Grotesk', sans-serif", color:"#f1f5f9" }}>
      <style>{CSS}</style>

      {/* Header */}
      <div style={{ borderBottom:"1px solid #0f172a", padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:"#020617", zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={{ width:"30px", height:"30px", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius:"8px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"15px" }}>🎯</div>
          <div>
            <div style={{ fontSize:"14px", fontWeight:"700" }}>Poly<span style={{color:"#6366f1"}}>Pro</span></div>
            <div style={{ fontSize:"10px", color:"#334155", fontFamily:"'JetBrains Mono', monospace" }}>Le meilleur pari du moment</div>
          </div>
        </div>
        <button onClick={onLogout} className="btn" style={{ background:"#0f172a", border:"1px solid #1e293b", color:"#475569", borderRadius:"7px", padding:"5px 10px", fontSize:"10px", cursor:"pointer", fontFamily:"'JetBrains Mono', monospace" }}>Clé</button>
      </div>

      <div style={{ maxWidth:"500px", margin:"0 auto", padding:"20px 16px" }}>

        {/* Config */}
        <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:"16px", padding:"18px", marginBottom:"16px" }}>
          <label style={{ color:"#475569", fontSize:"10px", fontFamily:"'JetBrains Mono', monospace", display:"block", marginBottom:"7px" }}>TON BUDGET POLYMARKET (USDC)</label>
          <div style={{ display:"flex", gap:"10px" }}>
            <input type="number" value={budget} onChange={e=>setBudget(parseInt(e.target.value)||100)} min={50} max={5000} step={50}
              style={{ flex:1, background:"#020617", border:"1px solid #1e293b", borderRadius:"8px", padding:"10px 12px", color:"#f1f5f9", fontSize:"16px", fontFamily:"'JetBrains Mono', monospace", outline:"none" }} />
            <button onClick={findBestBet} disabled={loading} className="btn" style={{
              flex:2, background: loading?"#1e293b":"linear-gradient(135deg,#6366f1,#8b5cf6)",
              border:"none", borderRadius:"10px", color: loading?"#475569":"white",
              fontSize:"13px", fontWeight:"700", padding:"10px 16px", cursor: loading?"not-allowed":"pointer"
            }}>
              {loading ? "⏳ Analyse..." : done ? "🔄 Nouveau pari" : "🎯 Trouver le meilleur pari"}
            </button>
          </div>
        </div>

        {/* Status */}
        {status && (
          <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:"12px", padding:"14px", marginBottom:"16px", fontFamily:"'JetBrains Mono', monospace", fontSize:"12px", color: status.startsWith("❌") ? "#ef4444" : "#6366f1", animation:"pulse 1s infinite" }}>
            {status}
          </div>
        )}

        {/* Résultat */}
        {bet && <BetCard bet={bet} />}

        {/* Intro si rien encore */}
        {!bet && !loading && !status && (
          <div style={{ textAlign:"center", padding:"48px 20px" }}>
            <div style={{ fontSize:"48px", marginBottom:"16px" }}>🎯</div>
            <h2 style={{ color:"#f1f5f9", fontSize:"18px", fontWeight:"700", marginBottom:"8px" }}>Prêt à analyser</h2>
            <p style={{ color:"#475569", fontSize:"13px", lineHeight:1.6 }}>
              Claude va scanner tous les marchés Polymarket et te donner <span style={{color:"#6366f1", fontWeight:"700"}}>LE seul meilleur pari</span> à faire maintenant — comme un pro.
            </p>
          </div>
        )}

        <p style={{ color:"#1e293b", fontSize:"10px", textAlign:"center", marginTop:"16px", fontFamily:"'JetBrains Mono', monospace" }}>
          ⚠️ Invest responsable. Ne mets jamais plus que tu peux perdre.
        </p>
      </div>
    </div>
  );
}

export default function Root() {
  const [apiKey, setApiKey] = useState("");
  if (!apiKey) return <Setup onSave={setApiKey} />;
  return <App2 apiKey={apiKey} onLogout={()=>setApiKey("")} />;
}
