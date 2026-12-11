import {test} from 'node:test'
import assert from 'node:assert/strict'
import {brokers,isBrokerAvailable,selectableBroker,crypto,instantPlans,challengePlans,prepareOrder,fundedAccountRules} from './vexo-data'

test('BEP20 uses the approved wallet',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT BEP20')?.address,'0x5a5e8f642073D954336A53E5CE24089f942D1c62')
})
test('TRC20 uses the approved wallet',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT TRC20')?.address,'TEeSLy7uzdfak1WUmKPfKsCmYAt3ajGhsZ')
})
test('ERC20, Ethereum and Bitcoin use the approved wallets',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT ERC20')?.address,'0x5a5e8f642073D954336A53E5CE24089f942D1c62')
  assert.equal(crypto.find(n=>n.id==='Ethereum')?.address,'0x5a5e8f642073D954336A53E5CE24089f942D1c62')
  assert.equal(crypto.find(n=>n.id==='Bitcoin')?.address,'bc1qleeyfhvfzd4le3gmwp2z4akv88l4gmqzzzdkpl')
})
test('the $3,000 Instant account costs $100',()=>{
  assert.equal(instantPlans.find(plan=>plan.size===3000)?.price,100)
})
test('all other account prices use the same 100/70 increase, rounded to whole dollars',()=>{
  const expectedPrices={
    instant:[100,166,266,366,499,666,831,1164,1664],
    challenge:[69,116,184,254,444,691],
  }
  assert.deepEqual(instantPlans.map(plan=>plan.price),expectedPrices.instant)
  assert.deepEqual(challengePlans.map(plan=>plan.price),expectedPrices.challenge)
})
test('no coupon or supplied discount can reduce an order price',()=>{
  for(const plan of [...instantPlans,...challengePlans]){
    const submitted={account_type:plan.type,account_size:plan.size,broker:'Pocket Option',payment_method:'USDT TRC20',coupon:'ANYCODE',price:1}
    const order=prepareOrder(submitted)
    assert.equal(order.price,plan.price)
    assert.equal(order.coupon,null)
  }
})
test('Quotex is listed and selectable like every other broker',()=>{
  assert.ok(brokers.some(b=>b.name==='Quotex'))
  assert.equal(isBrokerAvailable('Quotex'),true)
  assert.equal(selectableBroker('Quotex'),'Quotex')
  for(const broker of brokers) assert.equal(selectableBroker(broker.name),broker.name)
})
test('combined funded open-trade exposure breaches at 75% of daily loss limit',()=>{
  assert.equal(fundedAccountRules.openExposureBreachPercent,75)
})
test('single funded trade is limited to one sixth of account size',()=>{
  assert.equal(fundedAccountRules.singleTradeSizeDivisor,6)
})
test('a person may hold only one funded account',()=>{
  assert.equal(fundedAccountRules.maximumAccountsPerPerson,1)
})
test('none of the funded capital is withdrawable',()=>{
  assert.equal(fundedAccountRules.withdrawableCapitalPercent,0)
})
test('the best trading day may contribute at most 40% of payout-period profit',()=>{
  assert.equal(fundedAccountRules.payoutConsistencyPercent,40)
})
test('seven full calendar days without a closed trade breach a funded account',()=>{
  assert.equal(fundedAccountRules.inactivityDays,7)
})
test('funded traders must be adults and complete KYC before payout',()=>{
  assert.equal(fundedAccountRules.minimumAgeYears,18)
  assert.equal(fundedAccountRules.kycRequiredBeforePayout,true)
})
test('high-impact news restrictions extend two minutes before and after',()=>{
  assert.equal(fundedAccountRules.newsRestrictionMinutes,2)
})
test('weekend holding is prohibited',()=>{
  assert.equal(fundedAccountRules.weekendHoldingAllowed,false)
})
test('credential sharing is prohibited',()=>{
  assert.equal(fundedAccountRules.credentialSharingAllowed,false)
})
test('martingale and grid recovery strategies are prohibited',()=>{
  assert.equal(fundedAccountRules.martingaleAllowed,false)
  assert.equal(fundedAccountRules.gridTradingAllowed,false)
})
test('high-frequency exploitation and latency arbitrage are prohibited',()=>{
  assert.equal(fundedAccountRules.highFrequencyTradingAllowed,false)
  assert.equal(fundedAccountRules.latencyArbitrageAllowed,false)
})
test('third-party payout destinations are prohibited',()=>{
  assert.equal(fundedAccountRules.thirdPartyPayoutsAllowed,false)
})
