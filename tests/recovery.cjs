'use strict';
module.exports = async function testRecovery(source) {
  let count=0;
  const check=(v,m)=>{if(!v)throw Error(m);count++;};
  function setup(online=true) {
    const status={textContent:''}, link={href:'./'}, button={disabled:true,addEventListener(_,fn){this.click=fn;}};
    const nodes={'repair-status':status,return:link,repair:button};
    const removed=[], unregistered=[];
    const registration=scope=>({scope,unregister:async()=>{unregistered.push(scope);return true;}});
    const navigator={onLine:online,serviceWorker:{getRegistrations:async()=>[registration('https://example.org/Sprog/'),registration('https://example.org/other/')]}};
    const window={caches:{keys:async()=>['sprog-v14','sprog-v15','other-app'],delete:async key=>{removed.push(key);return true;}}};
    Object.defineProperty(window,'localStorage',{get(){throw Error('Recovery must not touch storage');}});
    new Function('document','navigator','window','location','URL',source)({getElementById:id=>nodes[id]},navigator,window,{href:'https://example.org/Sprog/recovery.html'},URL);
    return {button,status,link,removed,unregistered};
  }
  const a=setup();
  check(!a.button.disabled,'Recovery ready');
  await a.button.click();
  check(a.unregistered.join()==='https://example.org/Sprog/','Only Sprog worker unregistered');
  check(a.removed.join()==='sprog-v14,sprog-v15','Only Sprog caches removed');
  check(a.status.textContent.includes('Cache réparé') && a.link.href.startsWith('./?recovery='),'Safe navigation after repair');
  const b=setup(false); await b.button.click();
  check(!b.removed.length && !b.unregistered.length && b.status.textContent.includes('Connexion Internet'),'Offline repair refused safely');
  return count;
};
