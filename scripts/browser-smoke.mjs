// Run with ego-browser nodejs < scripts/browser-smoke.mjs after starting preview on port 4326.
const task = await taskSpace("Kabiro focused story verification");
const page = task.page("p1");
const base = "http://127.0.0.1:4326";
const assert = (ok, message) => { if (!ok) throw new Error(message); };
console.log({spaceId:task.spaceId});
await page.goto(base);
await page.waitForSelector('[data-start-build]');
await page.evaluate(()=>document.getElementById('story').scrollIntoView({behavior:'instant',block:'center'}));
await page.click('[data-start-build]', {label:"Approve demo requirement"});
await page.waitForFunction(()=>document.querySelector('[data-story-step="2"]').getAttribute('aria-pressed')==='true',undefined,{timeout:20000});
await page.click('[data-story-play]',{label:"Pause walkthrough for inspection"});
await page.click('[data-chapter="1"]',{label:"Inspect high value refund"});
assert(await page.evaluate(()=>document.querySelector('[data-chapter-result]').textContent.includes('750')), 'Chapter selection must change the evidence');
await page.click('[data-story-step="3"]',{label:"Open delivery approval stage"});
assert(await page.evaluate(()=>document.querySelector('[data-approved]').hidden),'Delivery must wait for human approval');
await page.click('[data-approve]',{label:"Approve demo delivery only"});
assert(await page.evaluate(()=>!document.querySelector('[data-approved]').hidden),'Approval must display its illustrative outcome');
await page.click('[data-story-reset]',{label:"Reset illustrative product story"});
assert(await page.evaluate(()=>document.querySelector('[data-approved]').hidden && !document.querySelector('[data-story-panel="0"]').hidden),'Reset must restore initial state');
await page.focus('[data-story-next]');
await page.press('[data-story-next]','Enter');
assert(await page.evaluate(()=>!document.querySelector('[data-story-panel="1"]').hidden),'Keyboard must advance the stage');
await page.click('[data-story-reset]',{label:"Restart full product walkthrough"});
await page.click('[data-story-play]',{label:"Play through to human checkpoint"});
await page.waitForFunction(()=>document.querySelector('[data-story-step="3"]').getAttribute('aria-pressed')==='true',undefined,{timeout:25000});
assert(await page.evaluate(()=>document.querySelector('[data-approved]').hidden && !document.querySelector('[data-story]').classList.contains('story-playing')),'Playback must stop without approving delivery');

const report = [];
for (const locale of ['/', '/de/']) {
  for (const width of [320,390,768,1440]) {
    await page.cdp('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<768});
    await page.cdp('Emulation.setTouchEmulationEnabled',{enabled:width<768});
    await page.goto(`${base}${locale}`);
    const dimensions = await page.evaluate(()=>({width:innerWidth,overflow:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,words:document.body.innerText.trim().split(/\s+/).length}));
    assert(dimensions.overflow<=dimensions.width,`Horizontal overflow at ${locale} ${width}px`);
    await page.click('[data-story-step="2"]',{label:"Open responsive verification stage"});
    await page.click('[data-chapter="2"]',{label:"Inspect decision record evidence"});
    assert(await page.evaluate(()=>document.querySelector('[data-chapter="2"]').getAttribute('aria-pressed')==='true'),'Chapter must respond');
    if(width<768){
      await page.click('[data-mobile-menu-toggle]',{label:"Open mobile navigation drawer"});
      assert(await page.evaluate(()=>!document.querySelector('[data-mobile-drawer]').hidden),'Mobile menu must open');
      await page.click('[data-mobile-menu-toggle]',{label:"Close mobile navigation drawer"});
      await page.click('header .md\\:hidden [data-theme-toggle]',{label:"Switch mobile color scheme"});
    }
    report.push({locale,...dimensions});
  }
}
await page.cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await page.goto(base);
await page.click('[data-story-play]',{label:"Start illustrative story playback"});
await page.waitForFunction(()=>document.querySelector('[data-story]').classList.contains('story-playing'));
await page.evaluate(()=>document.getElementById('architecture').scrollIntoView({behavior:'instant'}));
await page.waitForFunction(()=>!document.querySelector('[data-story]').classList.contains('story-playing'));
const stageBefore = await page.evaluate(()=>document.querySelector('[data-story-step][aria-pressed="true"]').dataset.storyStep);
await page.waitForTimeout(4200); // Deliberately exceed one stage to verify off-screen suspension.
assert(await page.evaluate(()=>document.querySelector('[data-story-step][aria-pressed="true"]').dataset.storyStep)===stageBefore,'Off-screen playback must not progress');
await page.cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await page.goto(base);
assert(await page.evaluate(()=>document.getAnimations().length===0),'Reduced motion must start without animations');
assert(await page.evaluate(()=>getComputedStyle(document.querySelector('h1')).opacity==='1'),'Heading must remain readable');
console.log({result:'PASS',report,checks:'stages, chapters, approval, reset, keyboard, mobile menus, themes, no overflow, off-screen pause, reduced motion'});
// Inspect the result, then finish the printed TaskSpace in a separate final browser call.
