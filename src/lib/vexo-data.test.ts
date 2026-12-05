import {test} from 'node:test'
import assert from 'node:assert/strict'
import {brokers,isBrokerAvailable,selectableBroker,crypto,instantPlans,challengePlans,prepareOrder,fundedAccountRules} from './vexo-data'

test('BEP20 uses the approved wallet',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT BEP20')?.address,'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d')
})
test('TRC20 uses the approved wallet',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT TRC20')?.address,'TJTQp3TzFLnPVY113zMqh4NBLEsKoy3yjz')
})
test('ERC20, Ethereum and Bitcoin use the approved wallets',()=>{
  assert.equal(crypto.find(n=>n.id==='USDT ERC20')?.address,'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d')
  assert.equal(crypto.find(n=>n.id==='Ethereum')?.address,'0x7cb2B926B7E892eF2cd8E1AFFA3715BeFE52CA7d')
  assert.equal(crypto.find(n=>n.id==='Bitcoin')?.address,'bc1q92uumc2cstgfnd2z86nstup2kyrmewjfsdhdyj')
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
