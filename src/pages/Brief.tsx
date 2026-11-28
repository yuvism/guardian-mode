import { Download, Printer } from 'lucide-react'

const LIVE = 'https://yuvism.github.io/guardian-mode/'

const D = ({ n }: { n: number | string }) => <span className="tag tag-d">D{n}</span>
const J = () => <span className="tag tag-j">J</span>

const SOURCES: [string, string][] = [
  ['Govt data via NewsBytes, Jul 2026: digital arrest, 2,97,727 complaints, ₹4,057.7 cr (2022–May 2026)', 'https://www.newsbytesapp.com/news/science/india-s-digital-arrest-scam-causes-4-000cr-losses-in-3-years/story'],
  ['Outlook Money (NCRP data): ~28 lakh cyber-fraud cases, ₹22,931 cr lost in 2025', 'https://www.outlookmoney.com/retirement/digital-arrest-has-no-legal-standing-senior-citizens-must-stay-alert'],
  ['Telangana Today: Hyderabad seniors lost ₹102 cr in 403 cases, Jan 2025–Jul 2026', 'https://telanganatoday.com/hyderabad-cybercrime-senior-citizens-lose-rs-102-crore-in-19-months'],
  ['Business Standard, Jun 2026: why educated elderly users fall for digital arrest', 'https://www.business-standard.com/technology/tech-news/digital-arrest-scam-fear-educated-elderly-victim-users-fall-cyber-fraud-126062500485_1.html'],
  ['RBI discussion paper, 9 Apr 2026 (trusted person, 1-hr lag); MediaNama on the 24-hr change rule', 'https://rbi.org.in/Scripts/PublicationsView.aspx?id=23810'],
  ['Business Today: transfers >₹10k are ~45% of fraud cases, ~98.5% of value', 'https://www.businesstoday.in/technology/news/story/rbi-suggests-cooling-off-period-for-upi-bank-transfers-what-it-means-for-you-525178-2026-04-10'],
  ['RBI / Moneylife: revised customer-liability and compensation directions, 2026', 'https://moneylife.in/article/rbi-notifies-digital-fraud-compensation-rules-gives-banks-more-time-delays-rollout/80882.html'],
  ['PIB, Elderly in India (Oct 2025): 60+ ≈ 17.3 cr in 2026, ~23 cr by 2036', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251028678601.pdf'],
  ['Ideas for India (NSS CMS:T 2025): smartphone access 44.7% at 60–69, 42% at 70+', 'https://www.ideasforindia.in/topics/governance/making-indias-digital-public-infrastructure-work-for-older-citizens'],
  ['IBEF: 55.49 cr users onboarded on UPI by Jun 2026', 'https://www.ibef.org/news/upi-onboarded-55-49-crore-users-by-june-2026-transactions-reach-us-3-56-trillion-in-fy26'],
  ['Safer Internet India survey: users aged 50+ were 15% of UPI users in 2023', 'https://saferinternetindia.com/wp-content/uploads/2025/03/Digital_Understanding-Senior-Citizens-Experience-with-Online-Fraud-A-Survey-Based-Assessment_compressed-1-2.pdf'],
  ['Inc42 (NPCI data): PhonePe 46.3% of UPI volume, Oct 2026', 'https://inc42.com/?p=538997'],
  ['PhonePe press: PhonePe Protect uses the DoT Financial Fraud Risk Indicator', 'https://www.phonepe.com/press/phonepe-rolls-out-phonepe-protect-to-safeguard-users-from-fraudulent-transactions/'],
  ['NPCI: UPI Circle FAQs (full and partial delegation)', 'https://npci.org.in/what-we-do/upi-circle/faqs'],
  ['TechCrunch, Mar 2026: Truecaller Family Protection', 'https://techcrunch.com/2026/03/12/truecallers-now-lets-you-hang-up-on-scammers-on-behalf-of-your-family/'],
  ['Google: Android in-call scam protection pilot with GPay, Paytm, Navi', 'https://blog.google/security/android-expands-pilot-in-call-scam-protection-financial-apps/'],
  ['TaxGuru: MuleHunter.AI live in ~26 banks', 'https://taxguru.in/rbi/ai-tool-launched-to-detect-mule-accounts-used-in-cyber-fraud.html'],
  ['Monzo help: Trusted Contacts (up to 3 Monzo users review large transfers)', 'https://monzo.com/help/account-security/trustedcontacts'],
  ['MAS, Feb 2024: 61,000+ Money Lock accounts, S$5.4bn locked', 'https://www.mas.gov.sg/news/parliamentary-replies/2024/oral-reply-to-parliamentary-question-on-money-lock'],
  ['EverSafe pricing: elder-fraud monitoring ~$16.99/month', 'https://www.eversafe.com/pricing/'],
  ['UK PSR dashboard, Jul 2026: 88% (£316m) of APP scam losses reimbursed', 'https://www.psr.org.uk/information-for-consumers/app-scams-reimbursement-dashboard/'],
  ['PhonePe press, 2021: IRDAI direct insurance broking licence', 'https://www.phonepe.com/press/phonepe-receives-insurance-broking-license/'],
  ['PIB: DPDP Rules 2025 notified 14 Nov 2025, phased to ~May 2027', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf'],
  ['I4C advisory via ThePrint: no arrests over video calls (WhatsApp/Skype)', 'https://theprint.in/india/cbi-ed-police-dont-arrest-people-through-video-calls-indian-cyber-crime-coordination-centre/2299608'],
  ['Google Pay help: UPI person-to-person limit ₹1 lakh/day at most banks', 'https://support.google.com/pay/india/answer/7359498?hl=en'],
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
        <header className="mb-2 border-b-2 border-violet-700 pb-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-violet-700">PM assignment · Option A · feature for an existing product</div>
          <h1>Guardian Mode for PhonePe: a family pause button for risky UPI payments</h1>
          <div className="src mt-1">
            Prototype: <a href={LIVE}>{LIVE.replace('https://', '')}</a> · <span className="tag tag-d">D#</span> data, with the source list at the end ·{' '}
            <span className="tag tag-j">J</span> my judgment or assumption, to validate
          </div>
        </header>
        <p className="mb-1">
          <b>In one line:</b> when an elderly parent starts a risky UPI payment (large, to a new payee, or during a call), it pauses <i>before it is sent</i>. A
          family member instantly gets the reasons and can call, block or approve. Everyday payments are never slowed down.
        </p>

        <div className="cols gap-x-8 print:columns-2">
          <h2>1 · Product-market fit</h2>
          <p>
            <b>User.</b> Elderly UPI users, plus the adult children who worry about them from another city. Personas: Ramesh, 68, a retired teacher in Kanpur
            who uses UPI for vegetables and bills; Riya, 27, his daughter, an engineer in Bengaluru <J />.
          </p>
          <p>
            <b>Problem.</b> In “digital arrest” and impersonation scams, fake police or CBI officers keep a senior on a WhatsApp or Skype video call and
            pressure them into moving their savings <D n={24} />. The victim types their own PIN, so the bank sees a valid payment, and no second person is
            involved at the moment that matters.
          </p>
          <p>
            <b>Evidence.</b> 2,97,727 digital-arrest complaints and ₹4,057.7 cr lost (2022 to May 2026), ≈ ₹1.36 lakh each <D n={1} />. All cyber fraud in
            2025: ₹22,931 cr across ~28 lakh cases, ≈ ₹82k each <D n={2} />. Hyderabad seniors alone lost ₹102 cr in 403 cases, ≈ ₹25 lakh each{' '}
            <D n={3} />, so seniors lose far more per case. Educated users fall for it too, so the attack is psychological, not a literacy gap <D n={4} />.
          </p>
          <p>
            <b>Insight.</b> Scams run on <i>isolation + urgency + authority</i>. Detection can’t stop a payment the victim approves. The cheapest fix is to
            bring family in for a few minutes, before the money leaves.
          </p>
          <p>
            <b>Why now.</b> (1) RBI’s Apr 2026 discussion paper proposes trusted-person approval for customers aged 70+ above ₹50k, a 1-hour lag above ₹10k,
            and a 24-hour wait before the trusted person can be changed. It is not yet final <D n={5} />. (2) Transfers above ₹10k are ~45% of fraud cases but
            ~98.5% of fraud value <D n={6} />. (3) Banks now carry more of the fraud cost <D n={7} />. (4) Monzo has shipped the same trusted-contact model in
            the UK since 2024 <D n={18} />.
          </p>
          <p>
            <b>Validation plan.</b> Before building, I would run 8 parent–child interviews and mine Play Store reviews. The two 60% assumptions below get
            tested first.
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
                  A: 17.3 cr aged 60+ <D n={8} /> × 43% with a smartphone <D n={9} /> × 60% who pay by UPI themselves <J /> = 4.5 cr. B: 55.5 cr UPI users{' '}
                  <D n={10} /> × 15% aged 50+ <D n={11} /> × half of those 60+ <J /> = 4.2 cr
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
                  × 46% PhonePe share <D n={12} /> × 60% with a willing, smartphone-using child <J />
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
            <b>Value at stake:</b> digital-arrest losses alone are ≈ ₹920 cr a year (D1 ÷ 4.4 years). <b>Trends:</b> the 60+ population is heading to ~23 cr
            by 2036 <D n={8} />; liability is shifting to providers (the UK now reimburses 88% of APP-scam losses, £316m <D n={21} />); family-safety features
            are appearing from Truecaller and Google <D n="15–16" />. <b>Growth:</b> the same rails fit first-time users and persons with disabilities, groups
            RBI also names <D n={5} />.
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
                  <b>PhonePe Protect</b> (direct, our base)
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
                <td>Wrong direction: the parent spends the child’s money, so the parent’s own savings stay exposed</td>
              </tr>
              <tr>
                <td>
                  <b>Google, Truecaller</b>
                </td>
                <td>
                  Warn on scam calls and screen-share; a family admin can end a call <D n="15–16" />
                </td>
                <td>Protect the call, not the money; one-person warnings; limited devices and languages</td>
              </tr>
              <tr>
                <td>
                  <b>Banks + RBI</b>
                </td>
                <td>
                  Mule detection (MuleHunter in ~26 banks) <D n={17} />; trusted-person draft <D n={5} />
                </td>
                <td>Bank by bank; the draft covers only 70+ and payments above ₹50k</td>
              </tr>
              <tr>
                <td>
                  <b>Global analogs</b>
                </td>
                <td>
                  Monzo Trusted Contacts <D n={18} />; Singapore Money Lock, 61k accounts, S$5.4bn <D n={19} />; EverSafe at ~$17/month <D n={20} />
                </td>
                <td>Single bank, or monitoring after the fact; no call context; not in India</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p>
            <b>Differentiation:</b> the only layer that combines <b>call context + a hold before sending + family approval</b>, across every bank, inside the
            app that carries 46% of UPI volume.
          </p>

          <h2>4 · Revenue roadmap</h2>
          <p>
            <b>Principle:</b> the core protection is free forever. Safety never goes behind a paywall.
          </p>
          <ul>
            <li>
              <b>Phase 1, months 0–6: free pilot</b> in 2 cities. Goal: prove ₹ stopped, with false holds under 5%.
            </li>
            <li>
              <b>Phase 2, months 6–18: Guardian Plus at ₹499/yr</b> <J />. Up to 3 guardians, a human scam-check callback, and ₹50k cyber-fraud cover sold
              through PhonePe’s IRDAI broking licence <D n={22} />. Per payer: ₹499 − ₹120 cover − ₹60 helpline − ₹20 infra = <b>₹299 contribution (60%)</b>
              . With in-app CAC of ~₹50, payback is about 2 months <J />.
            </li>
            <li>
              <b>Phase 3, months 18+: a “trusted-person rail” sold to banks</b> at ~₹60 per protected account per year <J />. It helps banks meet RBI’s rule
              once final and cut their fraud payouts. Bank-level hooks also cover netbanking and RTGS, which closes the “use another app” bypass.
            </li>
            <li>
              <b>Year 3 at SOM</b> <J />: Plus 6L × 8% × ₹499 ≈ ₹2.4 cr; family-insurance cross-sell 6L × 2% × ₹3,000 ≈ ₹3.6 cr; bank fees 3L × ₹60 ≈ ₹1.8
              cr. <b>Total ≈ ₹8 cr a year.</b> Honestly, that is a modest P&amp;L. The bigger prize is senior trust and retention, the family graph, and being
              ready for RBI’s rule on day one.
            </li>
          </ul>

          <h2>5 · Design choices</h2>
          <ul>
            <li>
              <b>Pause before sending.</b> The UPI request is created only after the check clears, so no money is held and settlement doesn’t change{' '}
              <J />.
            </li>
            <li>
              <b>Five explainable signals, no black box:</b> P2P ≥ ₹10k (RBI’s lag line <D n={6} />); first payment to a payee ≥ ₹2k; on any phone or
              internet call; screen being shared; DoT-flagged number <D n={13} />. Two or more signals make it high risk: it waits for a guardian or
              auto-cancels after 60 minutes, mirroring RBI’s 1-hour lag. Apps can detect <i>that</i> a call is active without restricted permissions, but
              not <i>who</i> is calling, so the rule is “on any call” <J />. The demo amount is ₹98,000 because UPI caps P2P at ₹1 lakh a day <D n={25} />.
            </li>
            <li>
              <b>Elder-first UI:</b> text ≥ 18px, tap targets ≥ 56px, Hindi and English, voice readout, and calm wording that never shames.
            </li>
            <li>
              <b>Safety without surveillance:</b> the guardian sees flagged payments only, never the balance or history, and can never start a payment. The
              parent’s PIN always authorises.
            </li>
            <li>
              <b>Hard to switch off:</b> a 24-hour delay plus a guardian alert, because scammers coach victims to disable protections. This matches RBI’s
              draft 24-hour rule <D n={5} />.
            </li>
            <li>
              <b>Left out on purpose:</b> call-audio AI (privacy, and Google already does it at OS level); full spending visibility (dignity and elder-abuse
              risk); guardian-initiated payments (UPI Circle already covers this); card and netbanking (Phase 3, via banks); investment-scam detection; an
              account kill switch (RBI is proposing one at bank level).
            </li>
          </ul>

          <h2>6 · Go-to-market: the first 1,000 pairs</h2>
          <p>The worried child is the buyer and the installer, so we start with children.</p>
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
                  RWAs, senior associations and pension-day camps at bank branches in Hyderabad and Pune <J />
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
            Blended CAC = (500×₹15 + 300×₹175 + 200×₹50) ÷ 1,000 ≈ <b>₹70 per pair</b> <J />. Hyderabad has the best-documented senior losses <D n={3} />.{' '}
            <b>Retention:</b> 80% of pairs active at 90 days <J />; the main churn risk is false holds. <b>At scale:</b> an opt-in prompt for users who pay a
            parent’s bills.
          </p>

          <h2>7 · Regulatory and risk</h2>
          <p>
            <b>Compliance:</b> an app-layer check that runs before the payment starts, inside NPCI’s third-party-app model, with no change to UPI settlement.
            It is built to switch to RBI’s trusted-person rule when that is final <D n={5} />. <b>Privacy (DPDP Act 2023 and Rules 2025; core duties from
            ~May 2027 <D n={23} />):</b> the parent is the data principal, so consent is explicit and revocable, with notice in Hindi or English, flagged-only
            data and limits on retention.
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
                <td>Narrow signals; merchants exempt; weekly review; kill criterion if false holds pass 10%</td>
              </tr>
              <tr>
                <td>The guardian can’t be reached</td>
                <td>Up to 3 guardians; auto-cancel only for high-risk P2P; hospitals and bills never paused</td>
              </tr>
              <tr>
                <td>Scammer says “turn it off” or “use another app”</td>
                <td>24-hour delay plus an alert; a bank-level flag in Phase 3</td>
              </tr>
              <tr>
                <td>The guardian misuses it (elder abuse)</td>
                <td>No balance view and no payments; the parent can remove the guardian (24-hour delay)</td>
              </tr>
              <tr>
                <td>An RBI mandate makes it a commodity</td>
                <td>Ship first with the best UX and the family graph; sell the rail to banks</td>
              </tr>
            </tbody>
          </table>

          <h2>8 · Success metrics</h2>
          <ul>
            <li>
              <b>North star: ₹ of scam payments stopped per month</b>, whether blocked by a guardian, cancelled after a check or auto-cancelled, and confirmed by
              a 1930 report or guardian review.
            </li>
            <li>
              <b>KPIs:</b> activated pairs; checks resolved within 60 min (&gt; 80%) <J />; median guardian response (&lt; 10 min) <J />; false-hold rate (&lt;
              5%) <J />; parent opt-out rate; 90-day pair retention; a senior “I still feel independent” score.
            </li>
            <li>
              <b>Guardrail:</b> zero added latency on payments that aren’t flagged.
            </li>
            <li>
              <b>Measurement:</b> a staggered city-by-city rollout (difference-in-differences) against matched seniors who aren’t enrolled. There is no A/B
              holdout, because withholding protection would be unethical.
            </li>
          </ul>
        </div>

        <section className="avoid-break mt-2 border-t border-zinc-200 pt-1.5">
          <div className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">Sources (researched 28 Nov 2026) <span className="font-medium normal-case tracking-normal">· concept work for a PM assignment, not affiliated with PhonePe</span></div>
          <ol className="src columns-1 gap-x-5 pl-4 sm:columns-2 print:columns-3" style={{ listStyle: 'none', paddingLeft: 0 }}>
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
