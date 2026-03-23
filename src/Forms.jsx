import { useState } from "react";

/* ═══════════════════════════════════════════════════════
   BLESSED TO TRANSFORM — ALL 6 FORMS
   All connected to: https://formspree.io/f/mbdzvzvz
   Each form tags itself so you know which is which
   in your inbox subject line.
   ═══════════════════════════════════════════════════════ */

const ENDPOINT = "https://formspree.io/f/mbdzvzvz";

async function submitForm(formName, data) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: `BTT Website — ${formName}`, ...data }),
  });
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --pink:#f72585;--purple:#7209b7;--blue:#4361ee;
  --g:linear-gradient(135deg,#f72585,#7209b7,#4361ee);
  --text:#0d0d0d;--muted:#555;--light:#888;
  --bg:#f4f0fa;--white:#fff;--border:#e8e0f5;
  --fh:'Syne',sans-serif;--fb:'Plus Jakarta Sans',sans-serif;
  --ease:cubic-bezier(.16,1,.3,1);
  --shadow:0 4px 24px rgba(114,9,183,.08);
  --shadow-h:0 12px 40px rgba(114,9,183,.14);
}
html{scroll-behavior:smooth}
body{font-family:var(--fb);background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased;min-height:100vh;padding:40px 16px}
.page{max-width:680px;margin:0 auto}

/* LOGO */
.logo{display:flex;align-items:center;gap:10px;margin-bottom:40px;text-decoration:none}
.logo-img{width:44px;height:44px;border-radius:10px;overflow:hidden;box-shadow:0 2px 12px rgba(247,37,133,.25);flex-shrink:0}
.logo-img img{width:100%;height:100%;object-fit:cover}
.logo-name{font-family:var(--fh);font-size:17px;font-weight:800;color:var(--text)}

/* TABS */
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px}
.tab-btn{
  display:inline-flex;align-items:center;gap:7px;
  padding:9px 18px;border-radius:50px;
  font-family:var(--fb);font-size:13px;font-weight:600;cursor:pointer;
  border:1.5px solid var(--border);background:var(--white);color:var(--muted);
  transition:all .2s;
}
.tab-btn:hover{border-color:var(--pink);color:var(--pink)}
.tab-btn.active{background:var(--g);color:white;border-color:transparent;box-shadow:0 4px 16px rgba(247,37,133,.25)}
.tab-icon{font-size:15px}

/* FORM CARD */
.card{background:var(--white);border-radius:24px;padding:40px;box-shadow:var(--shadow);border:1px solid var(--border)}
.kicker{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--pink);margin-bottom:12px}
.kicker::before{content:'';width:16px;height:2px;background:var(--g);border-radius:1px}
.form-title{font-family:var(--fh);font-size:28px;font-weight:800;letter-spacing:-.02em;color:var(--text);margin-bottom:8px;line-height:1.1}
.form-desc{font-size:14px;color:var(--muted);line-height:1.7;padding-bottom:24px;border-bottom:1px solid var(--border);margin-bottom:28px}

/* FIELDS */
.fg{display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.row .fg{margin-bottom:0}
.label{font-size:11px;font-weight:700;color:var(--light);text-transform:uppercase;letter-spacing:.1em}
.label .r{color:var(--pink);margin-left:2px}
.inp,.sel,.ta{
  width:100%;background:#faf8fd;border:1.5px solid var(--border);
  border-radius:12px;padding:13px 16px;
  color:var(--text);font-family:var(--fb);font-size:14px;
  outline:none;transition:border-color .2s,background .2s,box-shadow .2s;
}
.inp:focus,.sel:focus,.ta:focus{
  border-color:var(--pink);background:#fff5fb;
  box-shadow:0 0 0 3px rgba(247,37,133,.08);
}
.inp::placeholder,.ta::placeholder{color:#bbb}
.ta{resize:vertical;min-height:110px;line-height:1.6}
.sel option{background:white;color:var(--text)}

/* CHECKS */
.checks{display:flex;flex-direction:column;gap:10px;margin-bottom:16px}
.ci{display:flex;align-items:flex-start;gap:10px;cursor:pointer}
.ci input{width:18px;height:18px;border:1.5px solid var(--border);border-radius:5px;cursor:pointer;flex-shrink:0;accent-color:var(--pink);margin-top:1px}
.ci-label{font-size:14px;color:var(--text);line-height:1.5}
.ci-label small{display:block;font-size:12px;color:var(--muted);margin-top:2px}

/* AMOUNTS */
.amounts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.amt{padding:12px 6px;border-radius:10px;border:1.5px solid var(--border);background:var(--white);font-family:var(--fb);font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;transition:all .2s;text-align:center}
.amt:hover{border-color:var(--pink);color:var(--pink)}
.amt.on{background:var(--g);color:white;border-color:transparent;box-shadow:0 4px 14px rgba(247,37,133,.25)}

/* DIVIDER */
.divider{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:var(--light);margin:24px 0 16px;display:flex;align-items:center;gap:12px}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:var(--border)}

/* NOTICE */
.notice{background:rgba(247,37,133,.06);border:1px solid rgba(247,37,133,.2);border-radius:10px;padding:12px 16px;font-size:13px;color:var(--purple);line-height:1.6;margin-bottom:20px}
.notice strong{color:var(--pink)}

/* SUBMIT */
.submit{
  width:100%;padding:16px;border-radius:50px;border:none;cursor:pointer;
  background:var(--g);color:white;font-family:var(--fb);
  font-weight:700;font-size:16px;
  transition:opacity .2s,transform .2s,box-shadow .2s;
  box-shadow:0 4px 20px rgba(247,37,133,.3);margin-top:8px;
}
.submit:hover{opacity:.9;transform:translateY(-2px);box-shadow:0 10px 32px rgba(247,37,133,.35)}
.submit:disabled{opacity:.6;cursor:not-allowed;transform:none}

/* ERROR */
.err{color:var(--pink);font-size:13px;margin-bottom:12px;padding:10px 14px;background:rgba(247,37,133,.06);border-radius:8px;border:1px solid rgba(247,37,133,.2)}

/* SUCCESS */
.success{text-align:center;padding:52px 28px;background:linear-gradient(135deg,rgba(247,37,133,.05),rgba(114,9,183,.05));border-radius:20px;border:1.5px solid rgba(247,37,133,.2)}
.success-icon{font-size:56px;margin-bottom:16px;display:block}
.success-title{font-family:var(--fh);font-size:26px;font-weight:800;letter-spacing:-.02em;color:var(--text);margin-bottom:10px}
.success-msg{font-size:15px;color:var(--muted);line-height:1.75;max-width:360px;margin:0 auto 24px}
.reset{display:inline-flex;align-items:center;gap:6px;background:transparent;color:var(--purple);font-family:var(--fb);font-weight:600;font-size:14px;padding:10px 22px;border-radius:50px;border:1.5px solid var(--purple);cursor:pointer;transition:all .2s}
.reset:hover{background:var(--purple);color:white}

/* RESPONSIVE */
@media(max-width:540px){
  .card{padding:24px 18px}
  .row{grid-template-columns:1fr}
  .amounts{grid-template-columns:repeat(2,1fr)}
  .tabs{gap:6px}
  .tab-btn{padding:8px 14px;font-size:12px}
}
`;

function Done({ icon, title, msg, onReset }) {
  return (
    <div className="success">
      <span className="success-icon">{icon}</span>
      <h3 className="success-title">{title}</h3>
      <p className="success-msg">{msg}</p>
      <button className="reset" onClick={onReset}>Submit another →</button>
    </div>
  );
}

/* ─── FORM 1: CONTACT ───────────────────────────────── */
function ContactForm() {
  const blank = { name:"",email:"",phone:"",subject:"",message:"" };
  const [f,sf] = useState(blank);
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.value}));
  const go = async e => {
    e.preventDefault(); ss("loading");
    try { await submitForm("Contact Form", f); ss("done"); }
    catch { ss("error"); }
  };
  if (s==="done") return <Done icon="💜" title="Message received!" msg="Thank you for reaching out. We will respond within 48 hours." onReset={()=>{sf(blank);ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="row">
        <div className="fg"><label className="label">Full Name<span className="r">*</span></label><input className="inp" name="name" placeholder="Your full name" value={f.name} onChange={set} required /></div>
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="your@email.com" value={f.email} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg"><label className="label">Phone</label><input className="inp" name="phone" placeholder="+254 7XX XXX XXX" value={f.phone} onChange={set} /></div>
        <div className="fg">
          <label className="label">Subject<span className="r">*</span></label>
          <select className="sel" name="subject" value={f.subject} onChange={set} required>
            <option value="" disabled>Select subject</option>
            <option>I want to donate</option>
            <option>Sponsor a child</option>
            <option>Volunteer with BTT</option>
            <option>Corporate partnership</option>
            <option>Media enquiry</option>
            <option>General question</option>
          </select>
        </div>
      </div>
      <div className="fg"><label className="label">Message<span className="r">*</span></label><textarea className="ta" name="message" placeholder="How can we help you, or how would you like to support us?" value={f.message} onChange={set} required /></div>
      {s==="error" && <div className="err">Something went wrong. Please email us at info@blessedtotransform.org</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Sending…":"Send Message →"}</button>
    </form>
  );
}

/* ─── FORM 2: DONATION ──────────────────────────────── */
function DonationForm() {
  const blank = { name:"",email:"",phone:"",amount:"",custom:"",method:"",mpesa_code:"",in_memory:"",message:"" };
  const [f,sf] = useState(blank);
  const [picked,setPicked] = useState("");
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.value}));
  const pickAmt = v => { setPicked(v); sf(p=>({...p,amount:v,custom:""})); };
  const go = async e => {
    e.preventDefault(); ss("loading");
    const data = {...f, amount: f.custom||f.amount};
    try { await submitForm("Donation Confirmation", data); ss("done"); }
    catch { ss("error"); }
  };
  if (s==="done") return <Done icon="💛" title="Donation confirmed!" msg="Thank you for your generosity. You will receive an official receipt within 24 hours. God bless you." onReset={()=>{sf(blank);setPicked("");ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="notice"><strong>How to donate:</strong> Send to M-Pesa Till <strong>865368</strong> (BLESSED TO TRANSFORM) or Equity Bank Account <strong>0020268960739</strong>, then fill this form to confirm.</div>
      <div className="row">
        <div className="fg"><label className="label">Full Name<span className="r">*</span></label><input className="inp" name="name" placeholder="Your full name" value={f.name} onChange={set} required /></div>
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="your@email.com" value={f.email} onChange={set} required /></div>
      </div>
      <div className="fg"><label className="label">Phone</label><input className="inp" name="phone" placeholder="+254 7XX XXX XXX" value={f.phone} onChange={set} /></div>
      <div className="divider">Donation Amount (Ksh)</div>
      <div className="amounts">
        {["500","1000","2500","5000"].map(a=>(
          <button type="button" key={a} className={`amt${picked===a?" on":""}`} onClick={()=>pickAmt(a)}>
            Ksh {Number(a).toLocaleString()}
          </button>
        ))}
      </div>
      <div className="fg"><label className="label">Other Amount (Ksh)</label><input className="inp" name="custom" type="number" placeholder="Enter any amount" value={f.custom} onChange={e=>{set(e);setPicked("");}} /></div>
      <div className="fg">
        <label className="label">Payment Method<span className="r">*</span></label>
        <select className="sel" name="method" value={f.method} onChange={set} required>
          <option value="" disabled>Select method</option>
          <option>M-Pesa</option>
          <option>Equity Bank Transfer</option>
          <option>Cheque</option>
          <option>Cash</option>
          <option>International Transfer</option>
        </select>
      </div>
      {f.method==="M-Pesa" && (
        <div className="fg"><label className="label">M-Pesa Transaction Code<span className="r">*</span></label><input className="inp" name="mpesa_code" placeholder="e.g. QGH5KL9JXP" value={f.mpesa_code} onChange={set} required style={{textTransform:"uppercase",letterSpacing:".06em"}} /></div>
      )}
      <div className="fg"><label className="label">In Memory / Honor Of (optional)</label><input className="inp" name="in_memory" placeholder="e.g. In memory of John Kamau" value={f.in_memory} onChange={set} /></div>
      <div className="fg"><label className="label">Message (optional)</label><textarea className="ta" name="message" placeholder="Any special instructions or message…" value={f.message} onChange={set} style={{minHeight:80}} /></div>
      {s==="error" && <div className="err">Something went wrong. Please email info@blessedtotransform.org</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Submitting…":"Confirm My Donation 💛"}</button>
    </form>
  );
}

/* ─── FORM 3: VOLUNTEER ─────────────────────────────── */
function VolunteerForm() {
  const blank = { name:"",email:"",phone:"",nationality:"",occupation:"",skills:"",type:"",availability:"",experience:"",why:"",background_check:false };
  const [f,sf] = useState(blank);
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.type==="checkbox"?e.target.checked:e.target.value}));
  const go = async e => {
    e.preventDefault();
    if (!f.background_check) { alert("Please tick the background check box to proceed."); return; }
    ss("loading");
    try { await submitForm("Volunteer Application", f); ss("done"); }
    catch { ss("error"); }
  };
  if (s==="done") return <Done icon="🙌" title="Application received!" msg="Thank you for wanting to serve the children of Korogocho. Gladys will contact you within 3–5 working days." onReset={()=>{sf(blank);ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="row">
        <div className="fg"><label className="label">Full Name<span className="r">*</span></label><input className="inp" name="name" placeholder="Your full name" value={f.name} onChange={set} required /></div>
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="your@email.com" value={f.email} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg"><label className="label">Phone<span className="r">*</span></label><input className="inp" name="phone" placeholder="+254 7XX XXX XXX" value={f.phone} onChange={set} required /></div>
        <div className="fg"><label className="label">Nationality / Location<span className="r">*</span></label><input className="inp" name="nationality" placeholder="e.g. Kenyan, Nairobi" value={f.nationality} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg"><label className="label">Occupation</label><input className="inp" name="occupation" placeholder="e.g. Teacher, Nurse, Student" value={f.occupation} onChange={set} /></div>
        <div className="fg"><label className="label">Key Skills<span className="r">*</span></label><input className="inp" name="skills" placeholder="e.g. Teaching, Counselling" value={f.skills} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg">
          <label className="label">Type of Volunteering<span className="r">*</span></label>
          <select className="sel" name="type" value={f.type} onChange={set} required>
            <option value="" disabled>Select type</option>
            <option>Teaching & Tutoring</option>
            <option>Counselling & Mental Health</option>
            <option>Feeding Programme Support</option>
            <option>Health & Medical</option>
            <option>Events & Outreach</option>
            <option>Remote / Online Support</option>
            <option>Fundraising</option>
            <option>Photography / Media</option>
            <option>Other</option>
          </select>
        </div>
        <div className="fg">
          <label className="label">Availability<span className="r">*</span></label>
          <select className="sel" name="availability" value={f.availability} onChange={set} required>
            <option value="" disabled>Select availability</option>
            <option>Weekdays (Mon–Fri)</option>
            <option>Weekends only</option>
            <option>Full-time (temporary)</option>
            <option>Remote / Online only</option>
            <option>Flexible</option>
          </select>
        </div>
      </div>
      <div className="fg"><label className="label">Previous Volunteer Experience</label><textarea className="ta" name="experience" placeholder="Tell us about any previous volunteer or community work…" value={f.experience} onChange={set} style={{minHeight:90}} /></div>
      <div className="fg"><label className="label">Why volunteer with BTT?<span className="r">*</span></label><textarea className="ta" name="why" placeholder="Share your motivation for joining us…" value={f.why} onChange={set} required /></div>
      <div className="divider">Declaration</div>
      <div className="checks">
        <label className="ci">
          <input type="checkbox" name="background_check" checked={f.background_check} onChange={set} />
          <span className="ci-label">I agree to a background check before working with children at BTT.<small>Required for the safety of all children in our programs.</small></span>
        </label>
      </div>
      {s==="error" && <div className="err">Something went wrong. Please try again.</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Submitting…":"Submit Application →"}</button>
    </form>
  );
}

/* ─── FORM 4: PARTNERSHIP ───────────────────────────── */
function PartnershipForm() {
  const blank = { contact_name:"",org_name:"",email:"",phone:"",org_type:"",partnership_type:"",website:"",how:"" };
  const [f,sf] = useState(blank);
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.value}));
  const go = async e => {
    e.preventDefault(); ss("loading");
    try { await submitForm("Partnership Inquiry", f); ss("done"); }
    catch { ss("error"); }
  };
  if (s==="done") return <Done icon="🤝" title="Inquiry received!" msg="Thank you for your interest in partnering with BTT. We will review your inquiry and reach out within 5 working days." onReset={()=>{sf(blank);ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="row">
        <div className="fg"><label className="label">Contact Person<span className="r">*</span></label><input className="inp" name="contact_name" placeholder="Your full name" value={f.contact_name} onChange={set} required /></div>
        <div className="fg"><label className="label">Organisation Name<span className="r">*</span></label><input className="inp" name="org_name" placeholder="Organisation or company" value={f.org_name} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="official@org.com" value={f.email} onChange={set} required /></div>
        <div className="fg"><label className="label">Phone<span className="r">*</span></label><input className="inp" name="phone" placeholder="+254 7XX XXX XXX" value={f.phone} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg">
          <label className="label">Type of Organisation<span className="r">*</span></label>
          <select className="sel" name="org_type" value={f.org_type} onChange={set} required>
            <option value="" disabled>Select type</option>
            <option>Church / Faith Organisation</option>
            <option>NGO / Non-profit</option>
            <option>Company / Corporate</option>
            <option>School / University</option>
            <option>Government Body</option>
            <option>Media / Press</option>
            <option>Individual</option>
            <option>Other</option>
          </select>
        </div>
        <div className="fg">
          <label className="label">Type of Partnership<span className="r">*</span></label>
          <select className="sel" name="partnership_type" value={f.partnership_type} onChange={set} required>
            <option value="" disabled>Select type</option>
            <option>Financial Sponsorship</option>
            <option>In-Kind Donations</option>
            <option>Skills & Expertise</option>
            <option>Media & Awareness</option>
            <option>Events & Fundraising</option>
            <option>Child Sponsorship</option>
            <option>Formal MoU</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="fg"><label className="label">Website / Social Media</label><input className="inp" name="website" placeholder="e.g. www.yourorg.com or @handle" value={f.website} onChange={set} /></div>
      <div className="fg"><label className="label">How would you like to support BTT?<span className="r">*</span></label><textarea className="ta" name="how" placeholder="Describe the support or partnership you have in mind…" value={f.how} onChange={set} required /></div>
      {s==="error" && <div className="err">Something went wrong. Please try again.</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Submitting…":"Submit Inquiry →"}</button>
    </form>
  );
}

/* ─── FORM 5: CHILD SPONSORSHIP ─────────────────────── */
function SponsorshipForm() {
  const blank = { name:"",email:"",phone:"",country:"",level:"",amount:"",choose_child:"No",message:"",referral:"" };
  const [f,sf] = useState(blank);
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.value}));
  const go = async e => {
    e.preventDefault(); ss("loading");
    try { await submitForm("Child Sponsorship", f); ss("done"); }
    catch { ss("error"); }
  };
  if (s==="done") return <Done icon="🎓" title="Sponsorship request received!" msg="Thank you for choosing to sponsor a child's education. Gladys will personally contact you within 3 days to discuss next steps." onReset={()=>{sf(blank);ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="notice">Your sponsorship directly pays a child's school fees. You will receive regular updates and photos of the child you sponsor.</div>
      <div className="row">
        <div className="fg"><label className="label">Full Name<span className="r">*</span></label><input className="inp" name="name" placeholder="Your full name" value={f.name} onChange={set} required /></div>
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="your@email.com" value={f.email} onChange={set} required /></div>
      </div>
      <div className="row">
        <div className="fg"><label className="label">Phone<span className="r">*</span></label><input className="inp" name="phone" placeholder="+254 7XX XXX XXX" value={f.phone} onChange={set} required /></div>
        <div className="fg"><label className="label">Country / City<span className="r">*</span></label><input className="inp" name="country" placeholder="e.g. Kenya, Nairobi" value={f.country} onChange={set} required /></div>
      </div>
      <div className="divider">Sponsorship Details</div>
      <div className="fg">
        <label className="label">Sponsorship Level<span className="r">*</span></label>
        <select className="sel" name="level" value={f.level} onChange={set} required>
          <option value="" disabled>Select level</option>
          <option>Full School Fees (all fees per term)</option>
          <option>Partial Fees</option>
          <option>Monthly Contribution</option>
          <option>Annual Lump Sum</option>
          <option>I want to discuss options</option>
        </select>
      </div>
      <div className="fg"><label className="label">Amount You Can Commit — Ksh per term/month<span className="r">*</span></label><input className="inp" name="amount" type="number" placeholder="e.g. 5000" value={f.amount} onChange={set} required /></div>
      <div className="fg">
        <label className="label">Would you like to choose a specific child?</label>
        <div className="checks" style={{flexDirection:"row",gap:20,marginTop:6}}>
          {["Yes","No"].map(v=>(
            <label className="ci" key={v}>
              <input type="radio" name="choose_child" value={v} checked={f.choose_child===v} onChange={set} />
              <span className="ci-label">{v}{v==="No"?" (we'll match you)":" (we'll share profiles)"}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="fg"><label className="label">Message to the Child (optional)</label><textarea className="ta" name="message" placeholder="Write a short encouraging message for the child you'll be sponsoring…" value={f.message} onChange={set} style={{minHeight:90}} /></div>
      <div className="fg">
        <label className="label">How did you hear about BTT?<span className="r">*</span></label>
        <select className="sel" name="referral" value={f.referral} onChange={set} required>
          <option value="" disabled>Select one</option>
          <option>Social media (Facebook / Instagram)</option>
          <option>WhatsApp</option>
          <option>A friend or family member</option>
          <option>Church</option>
          <option>Google search</option>
          <option>Event / Outreach</option>
          <option>YouTube</option>
          <option>Other</option>
        </select>
      </div>
      {s==="error" && <div className="err">Something went wrong. Please try again.</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Submitting…":"Sponsor a Child 🎓"}</button>
    </form>
  );
}

/* ─── FORM 6: NEWSLETTER ────────────────────────────── */
function NewsletterForm() {
  const blank = { name:"",email:"",interests:[] };
  const [f,sf] = useState(blank);
  const [s,ss] = useState("idle");
  const set = e => sf(p=>({...p,[e.target.name]:e.target.value}));
  const toggle = v => sf(p=>({...p,interests:p.interests.includes(v)?p.interests.filter(i=>i!==v):[...p.interests,v]}));
  const go = async e => {
    e.preventDefault(); ss("loading");
    try { await submitForm("Newsletter Signup",{...f,interests:f.interests.join(", ")||"General Updates"}); ss("done"); }
    catch { ss("error"); }
  };
  const topics = ["Feeding Programme","Education & Scholarships","Health & Wellness","Economic Empowerment","Events & Outreach","Impact Stories","General Updates"];
  if (s==="done") return <Done icon="📬" title="You're subscribed!" msg="Welcome to the BTT family. You'll receive updates on our programs, impact stories, and events from Korogocho." onReset={()=>{sf(blank);ss("idle")}} />;
  return (
    <form onSubmit={go}>
      <div className="row">
        <div className="fg"><label className="label">First Name<span className="r">*</span></label><input className="inp" name="name" placeholder="Your first name" value={f.name} onChange={set} required /></div>
        <div className="fg"><label className="label">Email<span className="r">*</span></label><input className="inp" name="email" type="email" placeholder="your@email.com" value={f.email} onChange={set} required /></div>
      </div>
      <div className="divider">What interests you?</div>
      <div className="checks" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
        {topics.map(t=>(
          <label className="ci" key={t}>
            <input type="checkbox" checked={f.interests.includes(t)} onChange={()=>toggle(t)} />
            <span className="ci-label">{t}</span>
          </label>
        ))}
      </div>
      {s==="error" && <div className="err">Something went wrong. Please try again.</div>}
      <button className="submit" disabled={s==="loading"}>{s==="loading"?"Subscribing…":"Subscribe to Updates →"}</button>
    </form>
  );
}

/* ─── MAIN APP ──────────────────────────────────────── */
const FORMS = [
  { id:"contact",     icon:"📬", label:"Contact",    kicker:"Get In Touch",       title:"Contact Us",                 desc:"Have a question or want to learn more about our work in Korogocho?" },
  { id:"donation",    icon:"💛", label:"Donate",     kicker:"Make a Difference",  title:"Confirm Your Donation",      desc:"Already sent your donation? Fill this form so we can send your receipt and say thank you." },
  { id:"volunteer",   icon:"🙋", label:"Volunteer",  kicker:"Join Our Team",      title:"Volunteer Application",      desc:"Apply to volunteer with BTT. All volunteers working with children require a background check." },
  { id:"partnership", icon:"🤝", label:"Partner",    kicker:"Work With Us",       title:"Partnership Inquiry",        desc:"Interested in a formal partnership? Tell us about your organisation and how you'd like to collaborate." },
  { id:"sponsorship", icon:"🎓", label:"Sponsor",    kicker:"Change a Life",      title:"Sponsor a Child",            desc:"Directly fund a child's school fees and receive regular updates on their progress." },
  { id:"newsletter",  icon:"📰", label:"Updates",    kicker:"Stay Connected",     title:"Get BTT Updates",            desc:"Subscribe to receive impact stories, program updates, and news from Korogocho." },
];

const COMPONENTS = {
  contact:     <ContactForm />,
  donation:    <DonationForm />,
  volunteer:   <VolunteerForm />,
  partnership: <PartnershipForm />,
  sponsorship: <SponsorshipForm />,
  newsletter:  <NewsletterForm />,
};

export default function App() {
  const [active, setActive] = useState("contact");
  const form = FORMS.find(f => f.id === active);
  return (
    <>
      <style>{CSS}</style>
      <div className="page">
        <a href="/" className="logo">
          <div className="logo-img">
            <img src="/logo.png" alt="Blessed to Transform" />
          </div>
          <span className="logo-name">Blessed to Transform</span>
        </a>

        <div className="tabs">
          {FORMS.map(f => (
            <button key={f.id} className={`tab-btn${active===f.id?" active":""}`} onClick={() => setActive(f.id)}>
              <span className="tab-icon">{f.icon}</span>{f.label}
            </button>
          ))}
        </div>

        <div className="card">
          <div className="kicker">{form.kicker}</div>
          <h2 className="form-title">{form.title}</h2>
          <p className="form-desc">{form.desc}</p>
          {COMPONENTS[active]}
        </div>

        <p style={{textAlign:"center",fontSize:12,color:"#888",marginTop:20}}>
          © 2025 Blessed to Transform · Registered NGO · Korogocho, Nairobi
          <br /><strong style={{color:"#f72585"}}>info@blessedtotransform.org</strong> · <strong style={{color:"#f72585"}}>+254 713 314 522</strong>
        </p>
      </div>
    </>
  );
}
