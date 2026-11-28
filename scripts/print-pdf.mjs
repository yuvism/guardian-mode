// Prints a tab of the single-file build to PDF with headless Chrome.
// usage: node scripts/print-pdf.mjs deck|brief
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const which = process.argv[2]
const jobs = {
  deck: { query: '?tab=deck&print=1', out: ['Guardian-Mode-Deck.pdf', 'public/Guardian-Mode-Deck.pdf'] },
  brief: {
    query: '#brief',
    out: ['Guardian-Mode-Brief.pdf', 'public/Guardian-Mode-Brief.pdf', 'YuvrajSinghMeel_GuardianMode_PM_Assignment.pdf'],
  },
}
const job = jobs[which]
if (!job) throw new Error('usage: node scripts/print-pdf.mjs deck|brief')

const candidates = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const chrome = candidates.find((p) => existsSync(p))
if (!chrome) throw new Error('Chrome not found. Set CHROME=/path/to/chrome')

const html = resolve('dist-single/index.html')
if (!existsSync(html)) throw new Error('Run `npm run build:single` first')
const url = pathToFileURL(html).href + job.query
const first = resolve(job.out[0])
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=9000', `--print-to-pdf=${first}`, url], {
  stdio: 'ignore',
})
for (const o of job.out.slice(1)) copyFileSync(first, resolve(o))
console.log(`${which}: wrote ${job.out.join(', ')}`)
