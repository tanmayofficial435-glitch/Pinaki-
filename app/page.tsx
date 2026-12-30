import Link from "next/link";
import { ArrowRight, WandSparkles, PanelsTopLeft, Code2, Globe2, Layers3, ShieldCheck, Sparkles, MonitorSmartphone, Zap } from "lucide-react";

const features = [
  { icon: PanelsTopLeft, title: "Visual Website Builder", text: "Create polished pages with a visual canvas, reusable sections and responsive controls." },
  { icon: WandSparkles, title: "AI-Assisted Creation", text: "Turn a clear brief into a structured website starting point you can fully customise." },
  { icon: Code2, title: "Intelligence Code Studio", text: "Work directly with HTML, CSS and JavaScript, with a live preview beside your code." },
  { icon: Globe2, title: "Publish Your Website", text: "Prepare projects for hosting, custom domains and downloadable source code." },
  { icon: Layers3, title: "One Project Workspace", text: "Keep website files, assets, revisions and project settings organised together." },
  { icon: ShieldCheck, title: "Built for Growing Teams", text: "A foundation for individual accounts, team workspaces and enterprise controls." },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <Link href="/" className="brand"><span className="brand-mark">P</span><span>PINAKI <span style={{color:"#b39458"}}>INTELLIGENCE</span></span></Link>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">Features</a><a href="#workflow">How it works</a><a href="#plans">Plans</a>
        </nav>
        <div className="nav-actions">
          <Link className="btn btn-quiet" href="/sign-in">Sign in</Link>
          <Link className="btn btn-primary" href="/sign-up">Start building <ArrowRight size={14} style={{marginLeft:8}} /></Link>
        </div>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> THE INTELLIGENT WEBSITE WORKSPACE</div>
          <h1>From first idea to <span>live website.</span></h1>
          <p className="hero-copy">Design visually, create with AI, or take full control in code. Pinaki Intelligence brings your entire website-building workflow into one focused workspace.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/sign-up">Start creating <ArrowRight size={15} style={{marginLeft:9}} /></Link>
            <a className="btn btn-outline" href="#features">Explore the platform</a>
          </div>
          <div className="trust-row"><span>Visual + code workflows</span><span>Responsive by design</span><span>Your projects, organised</span></div>
        </div>
        <div className="preview-wrap" aria-label="Illustrative website builder preview">
          <div className="preview-window">
            <div className="preview-top"><i className="preview-dot"/><i className="preview-dot"/><i className="preview-dot"/><div className="preview-address"/></div>
            <div className="preview-content">
              <div className="preview-mini-nav"><b>STUDIO NORTH</b><span>ABOUT　 WORK　 CONTACT　 <i className="preview-mini-pill">LET'S TALK</i></span></div>
              <div className="preview-banner"><small>DESIGN / STRATEGY / DIGITAL</small><strong>Make your next idea matter.</strong><span>Thoughtful digital experiences for ambitious teams.</span><i>DISCOVER MORE</i></div>
              <div className="preview-cards"><div className="preview-card"/><div className="preview-card"/><div className="preview-card"/></div>
            </div>
          </div>
          <div className="float-chip">✦ Workspace preview <span>Visual builder concept</span></div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="section-head"><div className="eyebrow"><span className="eyebrow-dot"/> ONE CONNECTED WORKSPACE</div><h2>Everything you need to build for the web.</h2><p>Move from idea to design, code and publishing without scattering your work across disconnected tools.</p></div>
        <div className="feature-grid">
          {features.map(({icon: Icon,title,text}) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={19}/></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="section" id="workflow" style={{paddingTop:25}}>
        <div className="section-head"><div className="eyebrow"><span className="eyebrow-dot"/> THREE WAYS TO CREATE</div><h2>Your process. Your choice.</h2><p>Start from a proven layout, build independently on a blank canvas, or use AI to shape your first draft.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon"><PanelsTopLeft size={19}/></div><h3>Start with a template</h3><p>Choose a starting layout and make it yours with visual customisation.</p></article>
          <article className="feature-card"><div className="feature-icon"><MonitorSmartphone size={19}/></div><h3>Self-create</h3><p>Begin with a blank project and build each part with your own design decisions.</p></article>
          <article className="feature-card"><div className="feature-icon"><Sparkles size={19}/></div><h3>Create with AI</h3><p>Describe the website you want and use generated structure as an editable starting point.</p></article>
        </div>
      </section>

      <section className="plan-section" id="plans">
        <div className="section">
          <div className="section-head"><div className="eyebrow"><span className="eyebrow-dot"/> PLANS THAT CAN GROW WITH YOU</div><h2>Start simple. Scale when ready.</h2><p>Plan limits and billing will be configured before subscriptions are enabled. No payment is collected in this starter build.</p></div>
          <div className="plan-grid">
            <article className="plan-card"><div className="plan-label">01 / STARTER</div><h3>Free</h3><p>Explore the essential website-building workflow.</p><ul><li>Starter project allowance</li><li>Core templates</li><li>Basic code workspace</li><li>Source export foundation</li></ul><Link className="btn btn-outline" href="/sign-up">Get started</Link></article>
            <article className="plan-card highlight"><div className="plan-label">02 / PROFESSIONAL</div><h3>Pro</h3><p>More creative capacity for independent builders.</p><ul><li>Expanded project allowance</li><li>Advanced editor capabilities</li><li>AI-assisted workflow integration</li><li>Custom-domain publishing foundation</li></ul><Link className="btn btn-primary" href="/plans">Explore Pro</Link></article>
            <article className="plan-card"><div className="plan-label">03 / ORGANISATION</div><h3>Enterprise</h3><p>Workspace controls for teams and organisations.</p><ul><li>Organisation workspaces</li><li>Member roles and permissions</li><li>Central project management</li><li>Configurable usage limits</li></ul><Link className="btn btn-outline" href="/enterprise">Contact for details</Link></article>
          </div>
        </div>
      </section>

      <footer className="footer"><div className="footer-inner"><span>© {new Date().getFullYear()} Pinaki Intelligence. All rights reserved.</span><span>Imagine. Create. Build. Publish.</span></div></footer>
    </main>
  );
}
