import pocket from '@/assets/broker-pocketoption.png'
import quotex from '@/assets/broker-quotex.png'
import binomo from '@/assets/broker-binomo.png'
import olymp from '@/assets/broker-olymptrade.png'
import tradowix from '@/assets/broker-tradowix-clean.png'
import xprime from '@/assets/broker-xprime.png'
import btc from '@/assets/crypto-btc.png'
import eth from '@/assets/crypto-eth.png'
import usdt from '@/assets/crypto-usdt.png'

export type Plan = { type:'instant'|'challenge'; size:number; price:number; dailyLoss:number; split:number; profitTarget?:number; drawdown?:number; popular?:boolean }
export const instantPlans:Plan[] = [
  {type:'instant',size:3000,price:100,dailyLoss:700,split:92},{type:'instant',size:5000,price:166,dailyLoss:1167,split:92},{type:'instant',size:8000,price:266,dailyLoss:1867,split:92},{type:'instant',size:11000,price:366,dailyLoss:2567,split:92},{type:'instant',size:15000,price:499,dailyLoss:3500,split:92},{type:'instant',size:20000,price:666,dailyLoss:4667,split:92,popular:true},{type:'instant',size:25000,price:831,dailyLoss:5833,split:92},{type:'instant',size:35000,price:1164,dailyLoss:8167,split:92},{type:'instant',size:50000,price:1664,dailyLoss:11667,split:92},
]
export const challengePlans:Plan[] = [
  {type:'challenge',size:3000,price:69,profitTarget:1200,dailyLoss:900,drawdown:2000,split:92},{type:'challenge',size:5000,price:116,profitTarget:2000,dailyLoss:1500,drawdown:3333,split:92},{type:'challenge',size:8000,price:184,profitTarget:3200,dailyLoss:2400,drawdown:5333,split:92,popular:true},{type:'challenge',size:11000,price:254,profitTarget:4400,dailyLoss:3300,drawdown:7333,split:92},{type:'challenge',size:25000,price:444,profitTarget:10000,dailyLoss:7500,drawdown:16667,split:92},{type:'challenge',size:50000,price:691,profitTarget:20000,dailyLoss:15000,drawdown:33333,split:92},
]
export const brokers = [
  {name:'Pocket Option',lightSurface:true,logo:pocket,note:'Fast execution, wide instrument range'},{name:'Quotex',logo:quotex,note:'Low-latency order routing'},{name:'Binomo',logo:binomo,note:'Clean charting, mobile-first'},{name:'Olymp Trade',lightSurface:true,logo:olymp,note:'Established platform, deep liquidity'},{name:'Tradowix',lightSurface:true,logo:tradowix,note:'Institutional grade speed, high reliability',wordmark:true},{name:'XPrime',logo:xprime,note:'Precision execution, transparent payouts'},
]
export function isBrokerAvailable(name:string){return brokers.some(b=>b.name===name)}
export function selectableBroker(name?:string){return name&&isBrokerAvailable(name)?name:'Pocket Option'}
export const crypto = [
  {id:'USDT ERC20',network:'Ethereum Network (ERC-20)',logo:usdt,address:'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d'},
  {id:'USDT TRC20',network:'TRON Network (TRC-20)',logo:usdt,address:'TJTQp3TzFLnPVY113zMqh4NBLEsKoy3yjz'},
  {id:'USDT BEP20',network:'BNB Smart Chain (BEP-20)',logo:usdt,address:'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d'},
  {id:'Bitcoin',network:'Bitcoin Mainnet',logo:btc,address:'bc1q92uumc2cstgfnd2z86nstup2kyrmewjfsdhdyj'},
  {id:'Ethereum',network:'Ethereum Mainnet',logo:eth,address:'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d'},
]
export const howItWorks = [
  ['Choose your account','Pick Instant funding for immediate access, or take the lower-cost Challenge path.'],['Trade within the rules','Work toward your objective while respecting the daily loss and drawdown limits.'],['Complete verification','We review your trading history against the published account rules.'],['Receive funding','Qualified traders receive account access and retain up to 92% of eligible payouts.'],
]
export const fundedAccountRules = {
  openExposureBreachPercent:75,
  singleTradeSizeDivisor:6,
  maximumAccountsPerPerson:1,
  withdrawableCapitalPercent:0,
  payoutConsistencyPercent:40,
  inactivityDays:7,
  minimumAgeYears:18,
  newsRestrictionMinutes:2,
  weekendHoldingAllowed:false,
  kycRequiredBeforePayout:true,
  credentialSharingAllowed:false,
  martingaleAllowed:false,
  gridTradingAllowed:false,
  highFrequencyTradingAllowed:false,
  latencyArbitrageAllowed:false,
  thirdPartyPayoutsAllowed:false,
} as const
export const fundedRulesIntro = 'These rules apply to every funded account. Unless a rule specifically states a payout-only consequence, breaking a rule breaches the account: it is blocked, pending withdrawals are cancelled, and profits made while breaking a rule are not paid out.'
export const fundedRulesNote = 'Trading involves risk. Rules may be updated; the latest version on this page always applies.'
export const fundedAccountFaqs = [
  ['Funded Account Rules','What is the Daily Loss Limit?','Each funded plan has its own daily loss limit. If your losses in one day reach 100% of that limit, the account is breached.'],
  ['Funded Account Rules',`How much can I have in open trades at the same time? (${fundedAccountRules.openExposureBreachPercent}% Exposure Rule)`,`The combined stake of all live trades open at the same moment must stay strictly below ${fundedAccountRules.openExposureBreachPercent}% of your daily loss limit. Reaching ${fundedAccountRules.openExposureBreachPercent}% or more breaches the account automatically. Splitting a stake into several smaller trades does not avoid this rule: all simultaneous open trades count together.`],
  ['Funded Account Rules','What is the maximum size for a single trade?',`One trade cannot exceed 16⅔% of your account size (one ${fundedAccountRules.singleTradeSizeDivisor === 6 ? 'sixth' : `part in ${fundedAccountRules.singleTradeSizeDivisor}`}). This single-trade limit does not replace the combined open-trade exposure rule; both apply.`],
  ['Funded Account Rules',`Is there a ${fundedAccountRules.payoutConsistencyPercent}% payout consistency rule?`,`Yes. For each payout period, your most profitable trading day must contribute no more than ${fundedAccountRules.payoutConsistencyPercent}% of total net closed profit. Above that level, the payout is paused until additional compliant profit reduces the percentage to ${fundedAccountRules.payoutConsistencyPercent}% or less. This is a payout eligibility condition and does not by itself breach the account.`],
  ['Funded Account Rules',`What happens after ${fundedAccountRules.inactivityDays} days of inactivity?`,`You must open and close at least one genuine trade within every rolling ${fundedAccountRules.inactivityDays}-calendar-day period. A full ${fundedAccountRules.inactivityDays} calendar days without a closed trade breaches the funded account.`],
  ['Funded Account Rules','What identity checks are required before a payout?',`You must be at least ${fundedAccountRules.minimumAgeYears} years old and complete identity and address verification before your first withdrawal. False, borrowed, altered or third-party documents breach the account. You must also meet applicable legal and broker country requirements.`],
  ['Funded Account Rules','Can another person access or manage my funded account?','No. Only the registered and verified trader may log in or trade. Selling, renting, sharing credentials or allowing an account manager or another person to trade breaches the account.'],
  ['Funded Account Rules','Can I use a VPN or proxy? (IP Rule)','No. Logging in to a funded trading account through a VPN, proxy or Tor blocks the account immediately. Login time (Pakistan time), IP address and country are recorded. Use your normal home or mobile internet.'],
  ['Funded Account Rules','Can I withdraw the funded capital?',`No. ${fundedAccountRules.withdrawableCapitalPercent}% of the funded capital is withdrawable. Only real profits made while following every rule can be withdrawn.`],
  ['Funded Account Rules','Can one person have more than one funded account?',`No. Each person may hold only ${fundedAccountRules.maximumAccountsPerPerson} funded account. Shared, duplicate or multiple funded accounts are breached.`],
  ['Funded Account Rules','Is copy trading or hedging allowed?','No. Copying trades from other accounts or people, or opening opposite trades (UP and DOWN together) to lock in results, is not allowed.'],
  ['Funded Account Rules','Are martingale, grid trading or averaging down allowed?','No. Increasing a stake to recover losses, running a grid of progressively larger trades or adding to a losing position is prohibited. Splitting one recovery strategy into smaller trades does not make it compliant.'],
  ['Funded Account Rules','Are high-frequency trading and latency arbitrage allowed?','No. Trading designed to exploit quote delays, execution latency, stale prices, server errors or platform vulnerabilities is prohibited. High-frequency or tick-scalping behaviour intended to exploit the platform is also prohibited.'],
  ['Funded Account Rules','What is the high-impact news trading restriction?',`No trade may be opened, closed or modified from ${fundedAccountRules.newsRestrictionMinutes} minutes before until ${fundedAccountRules.newsRestrictionMinutes} minutes after a scheduled high-impact economic announcement affecting the traded instrument. Trading inside this window breaches the account.`],
  ['Funded Account Rules','Can I hold trades over the weekend?','No. All positions must be closed and all pending orders cancelled before the weekly market close. Holding a funded-account position over the weekend breaches the account.'],
  ['Funded Account Rules','Can I use bots, scripts or exploits?','No. Automated trading, bots, scripts, exploiting platform errors and any other system abuse breaches the account.'],
  ['Funded Account Rules','Can I withdraw to another person’s wallet or payment account?','No. Withdrawal destinations must belong to the verified trader. Third-party wallets, payment accounts and identity details are not accepted, and ownership verification may be required.'],
  ['Funded Account Rules','How are withdrawals reviewed?','Every withdrawal request is checked against the full trade history. If any rule was broken, the withdrawal is cancelled and its amount returns to the account balance.'],
  ['Funded Account Rules','What happens if my account is breached?','The account is blocked and the reason is shown when you log in. Pending withdrawals are cancelled and refunded to the balance. Profits made while breaking a rule are not paid out.'],
  ['Funded Account Rules','Will I be asked to pay to unlock a withdrawal or restore my account?','Never. You will not be asked for a deposit or payment to unlock a withdrawal or restore a breached account. If anyone asks for money for this purpose, it is a scam. Report it through Live support.'],
]
export const faqs = [
  ['Accounts','How do I receive my account confirmation?','After payment is confirmed, credentials are sent to your account email and the order status updates in your dashboard.'],['Challenge','What rules apply to Challenge accounts?','Each plan lists its profit target, daily loss limit and maximum drawdown. All three conditions remain active during evaluation.'],['Risk Rules','How does the Daily Loss Limit work?','The Daily Loss Limit resets at the platform server day. Open and closed losses both count toward it.'],['Brokers','Which brokers are supported?','Accounts currently support Pocket Option, Quotex, Binomo, Olymp Trade, Tradowix and XPrime.'],['Payouts','How are payouts handled?','Eligible funded traders can request payouts on the available cycle. Approved requests are normally processed within 24–48 hours.'],['Accounts','Can I scale to a larger account?','Yes. Scaling eligibility is based on consistency and payout history for the current tier.'],
  ...fundedAccountFaqs,
]
export const reviews = [
  ['Mohammed K.','UAE','Dashboard is clean and payouts are reliable. Best prop firm experience I’ve had.'],['Sarah P.','UK','Passed my evaluation in two weeks and got funded. The 92% split is real, no hidden fees.'],['Ahmed L.','Pakistan','Payments are fast and secure. Highly recommend VEXO FUNDED for serious traders.'],['James R.','USA','Tracking drawdown and targets live made a real difference. Professional setup.'],
]
export const money = (value:number) => `$${value.toLocaleString('en-US')}`
export function resolvePlan(key?:string){const [kind,size] = String(key ?? 'instant-20000').split('-'); const list=kind==='challenge'?challengePlans:instantPlans; return list.find((p)=>p.size===Number(size)) ?? instantPlans[5]}
export function prepareOrder(input:{account_type:'instant'|'challenge';account_size:number;broker:string;payment_method:string}){const plan=resolvePlan(`${input.account_type}-${input.account_size}`);return{account_type:plan.type,account_size:plan.size,price:plan.price,broker:input.broker,payment_method:input.payment_method,coupon:null}}
