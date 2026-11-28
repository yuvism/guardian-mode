import { Download, Printer } from 'lucide-react'
import qrSvg from '../assets/qr.svg?raw'

const LIVE = 'https://yuvism.github.io/guardian-mode/'
const REPO = 'https://github.com/yuvism/guardian-mode'

const D = ({ n }: { n: number | string }) => <span className="tag tag-d">D{n}</span>
const J = () => <span className="tag tag-j">J</span>

const SOURCES: [string, string][] = [
  ['NewsBytes: digital arrest ₹4,057.7 cr', 'https://www.newsbytesapp.com/news/science/india-s-digital-arrest-scam-causes-4-000cr-losses-in-3-years/story'],
  ['Outlook Money: ₹22,931 cr fraud, 2025', 'https://www.outlookmoney.com/retirement/digital-arrest-has-no-legal-standing-senior-citizens-must-stay-alert'],
  ['Telangana Today: Hyderabad seniors ₹102 cr', 'https://telanganatoday.com/hyderabad-cybercrime-senior-citizens-lose-rs-102-crore-in-19-months'],
  ['Business Standard: why educated users fall', 'https://www.business-standard.com/technology/tech-news/digital-arrest-scam-fear-educated-elderly-victim-users-fall-cyber-fraud-126062500485_1.html'],
  ['RBI, 23 Nov 2026: draft safeguards', 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64026'],
  ['Business Today: >₹10k = 98.5% of value', 'https://www.businesstoday.in/technology/news/story/rbi-suggests-cooling-off-period-for-upi-bank-transfers-what-it-means-for-you-525178-2026-04-10'],
  ['Moneylife: RBI liability rules 2026', 'https://moneylife.in/article/rbi-notifies-digital-fraud-compensation-rules-gives-banks-more-time-delays-rollout/80882.html'],
  ['PIB: Elderly in India 2025', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251028678601.pdf'],
  ['Ideas for India: NSS smartphone access', 'https://www.ideasforindia.in/topics/governance/making-indias-digital-public-infrastructure-work-for-older-citizens'],
  ['IBEF: 55.49 cr UPI users', 'https://www.ibef.org/news/upi-onboarded-55-49-crore-users-by-june-2026-transactions-reach-us-3-56-trillion-in-fy26'],
  ['Safer Internet India: 50+ = 15% of UPI', 'https://saferinternetindia.com/wp-content/uploads/2025/03/Digital_Understanding-Senior-Citizens-Experience-with-Online-Fraud-A-Survey-Based-Assessment_compressed-1-2.pdf'],
  ['MediaNama: UPI shares, Oct 2026', 'https://www.medianama.com/2026/11/223-phonepe-google-pay-upi-share-october-2026/'],
  ['PhonePe: PhonePe Protect', 'https://www.phonepe.com/press/phonepe-rolls-out-phonepe-protect-to-safeguard-users-from-fraudulent-transactions/'],
  ['NPCI: UPI Circle FAQs', 'https://npci.org.in/what-we-do/upi-circle/faqs'],
  ['TechCrunch: Truecaller Family Protection', 'https://techcrunch.com/2026/03/12/truecallers-now-lets-you-hang-up-on-scammers-on-behalf-of-your-family/'],
  ['Google: Android in-call scam pilot', 'https://blog.google/security/android-expands-pilot-in-call-scam-protection-financial-apps/'],
  ['TaxGuru: MuleHunter.AI in ~26 banks', 'https://taxguru.in/rbi/ai-tool-launched-to-detect-mule-accounts-used-in-cyber-fraud.html'],
  ['Monzo: Trusted Contacts', 'https://monzo.com/help/account-security/trustedcontacts'],
  ['Fintech News SG: Money Lock 350k+', 'https://fintechnews.sg/114020/security/singapore-scams/'],
  ['EverSafe: pricing', 'https://www.eversafe.com/pricing/'],
  ['UK PSR: 88% of APP losses refunded', 'https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard/'],
  ['PhonePe: IRDAI broking licence', 'https://www.phonepe.com/press/phonepe-receives-insurance-broking-license/'],
  ['PIB: DPDP Rules 2025', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf'],
  ['ThePrint: I4C video-call advisory', 'https://theprint.in/india/cbi-ed-police-dont-arrest-people-through-video-calls-indian-cyber-crime-coordination-centre/2299608'],
  ['Google Pay: UPI limit ₹1 lakh/day', 'https://support.google.com/pay/india/answer/7359498?hl=en'],
  ['Aura: Trusted Family Access', 'https://www.aura.com/press/release/new-feature-to-help-protect-senior-adults-from-online-crime'],
  ['BusinessWire: True Link × Huntington', 'https://www.businesswire.com/news/home/20250924098654/en'],
  ['Biometric Update: BioCatch $1.3 bn', 'https://www.biometricupdate.com/202409/permira-finalizes-1-3b-majority-stake-acquisition-of-biocatch'],
  ['Truecaller Q1 2026: Premium ≈ 0.8%', 'https://news.cision.com/truecaller-ab/r/user-and-premium-growth-continue--while-we-strengthen-the-platform-for-the-future,c4348026'],
  ['Business Today: 0.4% UPI MDR', 'https://www.businesstoday.in/personal-finance/story/upi-mdr-of-0-4-on-transactions-above-rs2000-from-october-15-what-you-need-to-know-555709-2026-09-15'],
]

export function Brief() {
  return (
    <div className="paper-wrap flex-1 overflow-y-auto px-3 py-6 sm:px-6 lg:py-10">
      <div className="no-print mx-auto mb-4 flex max-w-[860px] flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-zinc-400">The 2-page write-up that backs the prototype. Prints to exactly two A4 pages.</p>
        <div className="flex gap-2">
          <a
            href="Guardian-Mode-Brief.pdf"
            className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-zinc-900 hover:bg-violet-50"
          >
            <Download size={15} /> PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-zinc-200 hover:bg-white/5"
          >
            <Printer size={15} /> Print
          </button>
        </div>
      </div>

      <article className="paper mx-auto max-w-[860px] rounded-2xl bg-white px-6 py-7 shadow-2xl shadow-black/50 sm:px-10 sm:py-9">
        <header className="mb-2 flex items-start gap-4 border-b-2 border-violet-700 pb-2">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">
              PM assignment · Option A · feature for an existing product · Yuvraj Singh Meel · Updated 28 Nov 2026
            </div>
            <h1>Guardian Mode for PhonePe: a family pause button for risky UPI payments</h1>
            <div className="src mt-1">
              Live prototype: <a href={LIVE}>{LIVE.replace('https://', '')}</a> · Code: <a href={REPO}>{REPO.replace('https://', '')}</a> ·{' '}
              <span className="tag tag-d">D#</span> data, sources at the end · <span className="tag tag-j">J</span> my judgment, to validate
            </div>
          </div>
          <a href={LIVE} className="block h-[62px] w-[62px] shrink-0 [&_svg]:h-full [&_svg]:w-full" aria-label="QR code to the live prototype" dangerouslySetInnerHTML={{ __html: qrSvg }} />
        </header>
        <p className="mb-1">
          <b>In one line:</b> when an elderly parent starts a risky UPI payment (large, to a new payee, or during a call), it pauses <i>before it is sent</i>. A
          family member instantly gets the reasons and can call, block or approve. Everyday payments are never slowed down.
        </p>

        <div className="cols gap-x-8 print:columns-2">
          <h2>1 · Product-market fit</h2>
          <p>
            <b>User.</b> Elderly UPI users, plus the adult children who worry about them from another city. Personas: Ramesh, 68, a retired teacher in Kanpur;
            Riya, 27, his daughter, an engineer in Bengaluru <J />.
          </p>
          <p>
            <b>Problem.</b> In “digital arrest” scams, fake police or CBI officers keep a senior on a WhatsApp or Skype video call and pressure them into
            moving their savings <D n={24} />. The victim types their own PIN, so the bank sees a valid payment, and nobody else is involved at the moment that
            matters.
          </p>
          <p>
            <b>Evidence.</b> 2,97,727 digital-arrest complaints and ₹4,057.7 cr lost (2022 to May 2026), ≈ ₹1.36 lakh each <D n={1} />. All cyber fraud in
            2025: ₹22,931 cr over ~28 lakh cases, ≈ ₹82k each <D n={2} />. Hyderabad seniors lost ₹102 cr in 403 cases, ≈ ₹25 lakh each <D n={3} />.
            Educated users fall for it too <D n={4} />.
          </p>
          <p>
            <b>Insight.</b> Scams run on <i>isolation + urgency + authority</i>. Detection can’t stop a payment the victim approves. The cheapest fix is to
            bring family in for a few minutes, before the money leaves.
          </p>
          <p>
            <b>Why now.</b> (1) RBI’s 23 Nov 2026 draft lets any account holder name a trusted person to approve NEFT, RTGS and IMPS transfers above their own
            limit within one hour, from Jul 2027. It <b>excludes UPI</b>. Guardian Mode covers UPI with the same model <D n={5} />. (2) Transfers above ₹10k
            are ~45% of fraud cases but ~98.5% of value <D n={6} />. (3) Banks now carry more of the fraud cost <D n={7} />.
          </p>
          <p>
            <b>Validation plan.</b> 8 parent–child interviews and Play Store review mining before build; the two 60% assumptions below get tested first. Global
            evidence: banks, not consumers, pay for elder protection (True Link, EverSafe, BioCatch) <D n={20} />, <D n="27–28" />.
          </p>

          <div className="avoid-break">
            <h2>2 · Market sizing (users, two methods)</h2>
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Logic</th>
                  <th>Size</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>TAM</b> seniors paying by UPI
                  </td>
                  <td>
                    A: 17.3 cr aged 60+ <D n={8} /> × 43% with a smartphone <D n={9} /> × 60% who pay by UPI themselves <J /> = 4.5 cr. B: 55.5 cr UPI
                    users <D n={10} /> × 15% aged 50+ <D n={11} /> × half of those 60+ <J /> = 4.2 cr
                  </td>
                  <td className="whitespace-nowrap">
                    <b>≈ 4.3 cr</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>SAM</b> PhonePe pairs
                  </td>
                  <td>
                    × 45% PhonePe share <D n={12} /> × 60% with a willing, smartphone-using child <J />
                  </td>
                  <td className="whitespace-nowrap">
                    <b>≈ 1.2 cr</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>SOM</b> year 3
                  </td>
                  <td>
                    5% of SAM <J />
                  </td>
                  <td className="whitespace-nowrap">
                    <b>≈ 6 lakh pairs</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>Value at stake:</b> digital-arrest losses alone are ≈ ₹920 cr a year, all channels (D1 ÷ 4.4 years). <b>Trends:</b> 60+ population heading to
            ~23 cr by 2036 <D n={8} />; liability shifting to providers (the UK now reimburses 88% of APP-scam losses <D n={21} />); family-safety features
            from Truecaller and Google <D n="15–16" />.
          </p>

          <div className="avoid-break">
            <h2>3 · Competitor analysis</h2>
            <table>
              <thead>
                <tr>
                  <th>Player</th>
                  <th>What it does well</th>
                  <th>Where it falls short</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>PhonePe Protect</b> (our base)
                  </td>
                  <td>
                    Blocks payments to DoT-flagged numbers <D n={13} />
                  </td>
                  <td>The victim still decides alone; new mule numbers aren’t flagged yet</td>
                </tr>
                <tr>
                  <td>
                    <b>UPI Circle</b>
                  </td>
                  <td>
                    Family delegation on NPCI rails <D n={14} />
                  </td>
                  <td>Wrong direction: the parent spends the child’s money; the parent’s own savings stay exposed</td>
                </tr>
                <tr>
                  <td>
                    <b>Google, Truecaller</b>
                  </td>
                  <td>
                    Warn on scam calls and screen-share; a family admin can end a call <D n="15–16" />
                  </td>
                  <td>Protect the call, not the money; one-person warnings</td>
                </tr>
                <tr>
                  <td>
                    <b>Banks’ trusted-person check</b> (from Jul 2027)
                  </td>
                  <td>
                    Any adult; one-hour approval; mule detection in ~26 banks <D n="5" />, <D n={17} />
                  </td>
                  <td>NEFT/RTGS/IMPS only, <b>no UPI</b>; one bank at a time</td>
                </tr>
                <tr>
                  <td>
                    <b>Global analogs</b>
                  </td>
                  <td>
                    Monzo Trusted Contacts (advises only) <D n={18} />; Singapore Money Lock, 350k+ users, ~S$28 bn <D n={19} />; Aura Trusted Family Access{' '}
                    <D n={26} />; True Link × Huntington <D n={27} />
                  </td>
                  <td>
                    Single bank, or monitoring after the money moves. <b>None holds a payment across banks with call context</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <b>Differentiation:</b> call context + a hold before sending + family approval. It is the only family check on UPI, the channel RBI’s draft leaves
            out, inside the app with 45% of UPI volume.
          </p>

          <h2>4 · Revenue roadmap</h2>
          <p>
            <b>Principle:</b> the core protection, including up to 3 guardians, is free forever. UPI apps can’t charge fees for UPI payments, so we sell
            insurance and service, never “payment protection”.
          </p>
          <ul>
            <li>
              <b>Phase 1, months 0–6: free pilot</b> in Kanpur and Pune. Goal: prove ₹ stopped with false holds under 5%.
            </li>
            <li>
              <b>Phase 2, months 6–18: Guardian Plus at ₹499/yr</b> <J />: ₹50k cyber-fraud cover via PhonePe’s IRDAI broking licence <D n={22} /> + a human
              scam-check callback. Per payer: ₹499 − ₹120 cover (to validate with the insurer) − ₹60 helpline − ₹20 infra = <b>₹299 contribution (60%)</b>{' '}
              <J />.
            </li>
            <li>
              <b>Phase 3, months 18+:</b> trusted-person-as-a-service for smaller banks facing RBI’s Jul 2027 rule (~₹60 per account per year <J />), and an
              account-level guardian flag proposed to NPCI.
            </li>
            <li>
              <b>Year 3 at SOM</b> <J />: Plus at a 3% base conversion (Truecaller Premium is ~0.8% <D n={29} />) ≈ ₹0.9 cr; family-insurance cross-sell 6L × 2%
              × ₹3,000 ≈ ₹3.6 cr; bank fees 3L × ₹60 ≈ ₹1.8 cr. <b>Total ≈ ₹6.3 cr a year</b> (₹7.8 cr at 8% conversion).
            </li>
            <li>
              <b>Honest unit economics:</b> in-app upsell CAC ~₹50 pays back in ~2 months, but fully loaded, Plus alone doesn’t repay acquisition (LTV:CAC ≈ 1×
              at 8%). The free tier is paid for by senior retention, the 0.4% MDR on seniors’ merchant payments above ₹2,000 <D n={30} /> and cross-sell <J />.
            </li>
          </ul>

          <h2>5 · Design choices</h2>
          <ul>
            <li>
              <b>Pause before sending.</b> The UPI request is created only after the check clears, so no money is held and settlement doesn’t change <J />.
            </li>
            <li>
              <b>Five explainable signals:</b> P2P ≥ ₹10k <D n={6} />; a new or recent payee (first paid under 30 days ago, so a daily scam drip still counts);
              an active phone or internet call; screen sharing; a DoT-flagged number <D n={13} />. Payee and context signals count only from ₹2,000. <b>High</b>{' '}
              (2+ signals including a payee, DoT or screen signal) waits for a guardian or auto-cancels in 60 min, matching the 1-hour window in RBI’s draft{' '}
              <D n={5} />. <b>Medium</b> advises; the parent may continue. A big payment to a known payee only sends a quiet <b>note</b>. Apps can detect{' '}
              <i>that</i> a call is active, not <i>who</i> is calling <J />. The demo uses ₹98,000 because UPI caps P2P at ₹1 lakh a day <D n={25} />.
            </li>
            <li>
              <b>Elder-first UI:</b> text ≥ 18px, tap targets ≥ 56px, Hindi and English, voice readout. Parent-facing words: Riya gives a “second opinion”, not
              “approval”.
            </li>
            <li>
              <b>Safety without surveillance:</b> the guardian sees flagged payments only, never the balance, and can never start a payment.
            </li>
            <li>
              <b>Hard to switch off:</b> a 24-hour delay plus a guardian alert, like the 24-hour cooling period in RBI’s draft <D n={5} />.
            </li>
            <li>
              <b>Left out on purpose:</b> call-audio AI (privacy; Google does it at OS level); full spending view (dignity, elder-abuse risk);
              guardian-initiated payments (UPI Circle exists); a kill switch (RBI’s Stop Switch covers it).
            </li>
          </ul>

          <h2>6 · Go-to-market: the first 1,000 pairs</h2>
          <p>
            The worried child is the buyer and the installer. Prompt at the right moment: when the child pays a parent’s bill or adds family, and after
            scam-news spikes; prompt the parent during PhonePe Protect warnings <J />.
          </p>
          <table className="avoid-break">
            <thead>
              <tr>
                <th>Channel</th>
                <th>Pairs</th>
                <th>
                  CAC <J />
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Campus, alumni and workplace WhatsApp groups: “Protect your parents in 2 minutes”</td>
                <td>500</td>
                <td>₹0–30</td>
              </tr>
              <tr>
                <td>
                  RWAs, senior associations and pension-day camps at bank branches in <b>Kanpur and Pune</b> (Hindi and Marathi; Kanpur matches the persona){' '}
                  <J />
                </td>
                <td>300</td>
                <td className="whitespace-nowrap">₹150–200</td>
              </tr>
              <tr>
                <td>Cyber-police awareness drives (QR code to set up)</td>
                <td>200</td>
                <td>~₹50</td>
              </tr>
            </tbody>
          </table>
          <p>
            Blended CAC = (500×₹15 + 300×₹175 + 200×₹50) ÷ 1,000 ≈ <b>₹70 per pair</b> <J />. <b>Retention:</b> 80% of pairs active at 90 days <J />; the
            main churn risk is false holds.
          </p>

          <h2>7 · Regulatory and risk</h2>
          <p>
            <b>Compliance:</b> an app-layer check before the payment starts, inside NPCI’s third-party-app model, with no change to settlement. It switches on
            alongside banks’ trusted-person check from Jul 2027 <D n={5} />. <b>Privacy:</b> DPDP core duties by May 2027 at the latest <D n={23} />; the
            parent is the data principal, so consent is explicit and revocable, with flagged-only data.
          </p>
          <table className="avoid-break">
            <thead>
              <tr>
                <th>Risk</th>
                <th>Mitigation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>False holds annoy parents, who switch it off</td>
                <td>₹2k floor, NOTE level, merchants exempt; kill criterion if false holds pass 10%</td>
              </tr>
              <tr>
                <td>The guardian can’t be reached</td>
                <td>Up to 3 guardians, free; only HIGH auto-cancels; hospitals and bills never paused</td>
              </tr>
              <tr>
                <td>Scammer says “turn it off” or “use another app”</td>
                <td>24-hour delay + alert; warning copy; setup guides a bank-side daily UPI limit; NPCI flag (Phase 3)</td>
              </tr>
              <tr>
                <td>The guardian misuses it (elder abuse)</td>
                <td>No balance view and no payments; the parent can remove the guardian (24-hour delay)</td>
              </tr>
              <tr>
                <td>NPCI’s 30% cap freezes onboarding</td>
                <td>This is a retention play: SOM counts parents already on PhonePe</td>
              </tr>
            </tbody>
          </table>

          <h2>8 · Success metrics</h2>
          <ul>
            <li>
              <b>North star: ₹ of scam payments stopped per month</b>, in two tiers: <i>confirmed</i> (the payee is later flagged by DoT, MuleHunter or a 1930
              report) and <i>likely</i> (the parent says it was a scam).
            </li>
            <li>
              <b>KPIs:</b> activated pairs; checks resolved within 60 min (&gt; 80%) <J />; p90 guardian response (&lt; 15 min) <J />; false-hold rate (&lt;
              5%) <J />; opt-out rate; 90-day pair retention; a senior “I still feel independent” score.
            </li>
            <li>
              <b>Guardrails:</b> zero added latency on unflagged payments; <b>leakage</b>, the share of a protected senior’s large payments that move to other
              UPI apps after a hold.
            </li>
            <li>
              <b>Measurement:</b> a staggered city rollout (difference-in-differences) vs matched non-enrolled seniors; no A/B holdout, as withholding protection is unethical.
            </li>
          </ul>
        </div>

        <section className="mt-2 border-t border-zinc-200 pt-1.5">
          <div className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
            Sources (checked 28 Nov 2026){' '}
            <span className="font-medium normal-case tracking-normal">· concept prototype for a PM assignment, not affiliated with PhonePe</span>
          </div>
          <ol className="src columns-1 gap-x-5 pl-4 sm:columns-2 print:columns-4" style={{ listStyle: 'none', paddingLeft: 0 }}>
            {SOURCES.map(([label, url], i) => (
              <li key={url}>
                <b>D{i + 1}</b>{' '}
                <a href={url} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </div>
  )
}
