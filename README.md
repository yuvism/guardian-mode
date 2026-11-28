# Guardian Mode: a family pause button for risky UPI payments

**Live prototype:** https://yuvism.github.io/guardian-mode/
**2-page product brief:** https://yuvism.github.io/guardian-mode/#brief ([PDF](public/Guardian-Mode-Brief.pdf))

![Guardian Mode prototype: the Guardian Check on the parent's phone and the alert on the guardian's phone](docs/hero.png)

When an elderly parent starts a risky UPI payment (large, to a new payee, or while on a call), the payment **pauses before it is sent**. A trusted family member gets the reasons instantly and can **call, block or approve**. Everyday payments never slow down.

This is concept work for a Product Manager take-home (Option A: a missing feature for an existing product, here PhonePe). It is **not affiliated with PhonePe**. No real payments, no real data, no backend.

## The problem in one paragraph

In "digital arrest" scams, fake police or CBI officers keep a senior on a video call and pressure them into moving their savings. The victim enters their own PIN, so the bank sees a valid payment. India recorded 2,97,727 digital-arrest complaints and ₹4,057.7 crore in losses between 2022 and May 2026. RBI's April 2026 discussion paper proposes the same remedy this prototype builds: a trusted person who approves large transfers, plus a one-hour cooling-off window. Sources are in the brief.

## What the prototype shows

Two phones side by side: **Papa** (Ramesh, 68, Kanpur, the protected user) and **Riya** (27, Bengaluru, his guardian). A narration panel explains each step, tags every claim as **DATA** (with a source) or **JUDGMENT**, and shows the risk engine's rules firing live.

| # | Scenario | What it proves | Deep link |
|---|---|---|---|
| 1 | Everyday payment | ₹200 at the sabzi stall goes through with **zero** added friction | [open](https://yuvism.github.io/guardian-mode/?step=s1_amount) |
| 2 | Digital-arrest scam (hero) | Fake police call → ₹98,000 to a new payee → Guardian Check + alert → Riya calls → blocked | [open](https://yuvism.github.io/guardian-mode/?step=s2_check) |
| 3 | "Is this call real?" | 3 yes/no questions → verdict → guardian nudged, before any payment | [open](https://yuvism.github.io/guardian-mode/?step=s3_q) |
| 4 | Setup | The child invites; the parent consents (Hindi/English) and sees what the guardian *can't* see | [open](https://yuvism.github.io/guardian-mode/?step=s4_sent) |
| 5 | Turn-off attack | Turning protection off takes 24 hours and alerts the guardian | [open](https://yuvism.github.io/guardian-mode/?step=s5_pending) |

Branches in Scenario 2: Riya approves (needs a "spoke to Papa" checkbox, then Papa's own PIN), nobody replies (auto-cancels at 60 min), or Papa cancels it himself.

**Controls:** click inside either phone, use the **Next step** button, or press **→**. Add `&lang=hi` to any link to see the parent's screens in Hindi. The **Listen** button on the Guardian Check reads the warning aloud using the browser's speech engine.

## The risk engine (deliberately explainable)

Five plain rules (`src/demo/engine.ts`). Two or more = high risk, so the payment waits for a guardian or auto-cancels after 60 minutes.

1. Person-to-person payment of ₹10,000 or more (RBI's proposed cooling-off line)
2. First payment to this payee (₹2,000 or more)
3. On a phone or internet call, or one that ended in the last 10 minutes
4. Screen being shared
5. Payee number flagged by DoT's Financial Fraud Risk Indicator (medium or high)

Verified merchants, bills and hospitals are never paused. "Very high" DoT flags stay blocked by the existing protection.

## Run it locally

```bash
npm install
npm run dev            # http://localhost:5173/guardian-mode/
npm run build          # GitHub Pages build in dist/
npm run build:single   # one self-contained HTML file in dist-single/
```

Stack: Vite, React 19, TypeScript, Tailwind CSS v4 and lucide icons. All state is simulated in memory. Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Code map

```
src/demo/engine.ts     risk rules + policy per risk level
src/demo/flow.ts       every step of every scenario: screens, narration, transitions
src/demo/store.tsx     reducer, deep links (?step=), timers, speech
src/demo/i18n.ts       parent-side copy in English and Hindi
src/components/        phone frame, parent app, guardian app, stage, narration
src/pages/Brief.tsx    the 2-page written brief (prints to exactly two A4 pages)
```
