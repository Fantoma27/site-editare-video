(() => {
  'use strict';

  /* Real audio levels, measured from the finished files. Digits are base 36, 0 to z.
     wave: overall loudness, 6 per second, drawn in the hero timeline.
     bands: low, low-mid, high-mid, high, 10 per second, shown by the level bars.
     Optional: a reel without an entry simply has no waveform and flat bars. */
  const LEVELS = {
    haircut: {
      wave: 'aa56ttvutowoytzrtloq3tuqts98dujc5556454219939oprqmlhaeupqqkkhlka6649arqd995bfasrpfqmnwvfhiizrf7a984okjro86ena984898iia9va869clii2b9642a964399578agppphckjhab6755a842396542b94285000',
      bands: [
        'nnlebebtiqwutmsxwvqwwxswutvuwxauq0csqqtqonpoomiblnlnnkggcdb8201400000lme9bfjfhutpmdbebnnfkysrswxtmhim5dmtqmgf910nsnuvwkbjrokdf871nttqsravwtsnuutorpuzurzzzwuojhgeb600rykvsuzzkhhig9birnjeddolpnkoxtn40xwd1000bomhcovu42sqnjfa40lrplfc500ppkcd710krwrzvyofpqltsjbefrihhgb74lrnga200cpnjeed40mspkd20phg00000',
        'aea10a5xtuyxxywwxyhrzztyzvyyms2zu00wvwxvxvzn9888uukuc720a3bb629b20000be70ahllnnnopnlnmka3nttquvushfhogpnna45e6008advvtkfbb722g9d98vzwvsiuvqtrvzyxoakojkvzyupb6cc6b950oxhsotwtd60c7jledaa400a1a62nulg90xxi99428b653krp3097b984006a956a3009ac965435bmrsmztngbbqmqhgce331fa745acb30001c93097307ba920070300000',
        '4ij8678zzzuttzsqositusmpupsuioevq00utxutxtxl0009zzhp10006096005400000efc05jwxxxxxxwvvup8covzxqooxsgqtoxwud078585006txwjn80000dmpn8quttpijlotstxwyp38b67iomke03hgiihf0krgoipsjke679vsh01c00000000imggb1rrmdjeaiearsmok600010000000001001204a1agih87euobqlwnammnwrqekb30743200540000000007200001300000000000',
        'a9odbcbnoojhzmlla9szlfzpdcehlhwc800ltpourkm4000enk5g00000020002000000oee25iywzzyxwvwuqj2ohpsupkkytszhilnrj533182001ekopp50000ksur7ipeuql69rqhgolkp300003ea6101kmnlie0cmqa8be5ea02izxi00o0000010059aeb2dfkgkbkm8gyzqeb00000000000000000002140dgjj993l92ldulbuqjsvqcona0295550210000200002000000000000000000'
      ]
    },
    tip: {
      wave: 'ptophooqe99gmqetqxuqnjmppmstjelozthoknquvoolhsqkcfljhk9jikfisqmk9djytlj9tmpwrnoghkrkn76logqnlnifhkmoiint8gujlmgkronb8gce9esrrrjc9daipkrsomlmhia7feppjqnuxmfcuvmgljbksnpvjhnipcghndnfhagcabccceadnrsiajcfbeabcggtslbbqnocbdlga89ddc',
      bands: [
        'zywvvspkinmlngighgjvsuslmzzxyzvromlkmmqmooqrtvtnojvzszrsskosmnonpurooropomivzrsrnikroomkkmglonpuqpnmwzwvtpkhgllttstqqjgjwrtsntzzvurnlnmpkpnnmk9bftvrrljyxssrnjhlhjlkknrmrgoqomhiwrpqsmjhklhljjhehgdnrlokfirqzusrlnjmjciljkojouronlmrrinskfojikchlrnotprrsustyzwwuslmqommjnmipgjrstwvnpyxurqololsjhlmllojjuomliiurglihkjimgjnjikpsputuohlusmmlikjlinhhmjklomwxqlonuzwtsqhkjflihhihgffqrns',
        'rsysuvvpnxswurifehgolyvkitsqzxzvvurstttxxrvuxwzkphnqmzxwxmpxqrsytzzzwvxsvtkpxtqsnglustqrsrffrrstpjoruvuuspseknoyzzvusqffxxsyqxytrvvqpqqttystutb9arutrgvqspuvpqopqrtuuvskwfjyygafswsstvpmrtswwuvimfaookkpibllzwywnyqrlehoihpktvsxvxvuypsvulssjhcdnnkjyuwpswttyzuqplimxyyxlkmjwgelmuxwntxupqjuuujzlloqsjxqmuqpsldljeoielnfmcknnhhlvqxwytihooiqnjiokiiiipqjryvuwnghimvttvkhkhevprlidefckmhj',
        'iownvttmlvtxxunicffhhutoihhhusvowzsqrtuwxpurxtvhlfeiktzywlmsppqyruuwrqsmrsifxzniecfpoqnorqdcrqqpiemsoutmjmudhlnqxzvpsuedryotpztnmryolnnqqvptutb89mtwofzimmpvotqnppqrtymgpdhzzd9jtztlnyuknsqyytzjkc8ihgenj8ehusuvmztplgemhfunwtpwtywrwoiqwmpviebbkljksuwnpvmlsywlhfgjyzzxlkjkygcfkzpqpwzwhidxrocrgfjlpetlhrmorjb999ea9ikclbfileghunqtuqgfjlhihhhmkihggmqkowyttnedefqqrugehfdtrrmidckcdkgd',
        'iouuopsnfpvputngadccfwyzkccdqouqwtjgiupoogtmpqlnddahmmsqokhqznzwzposqkmgqqe9rsga88ailmqiln88kilkihmokkpnhek78dfnsolnmnaakpksmtrtkkofpmfhisiklk676dlprgpcgnslfknghhhhpqjtqufro67mrtsdfnmmkmnpoiqiej58567hd5celvytrqmliebdddojrskpqnouulanvkfngf87cptyknpiiyzommxzdefeoppozztzweaedpilorsqifdnmhalaimplihhcikjha76667668a7hutlbaddtuwxkjdcdddddddfeeeddfoigptqrocaabwutrjcc99sngga87h89he9'
      ]
    },
    oneplusone: {
      wave: 'hvthxrzcb8gbmfnlllxrqc5klvuoofpidigfgklve8foyilokkd7rgtfcsvdsjougfilbe9cigeoztkhhdjyph76oimfhghd342bme72cei8igge6hmgmlbekfhelhb7lij99rnchkckjc863nkb79epiechfd953djhdb9c87gdfkeirphmvo5lfjikchjc8lidiagpfhvke67sogklojafdutnhei9a677affb84ggdb85ei',
      bands: [
        '0suvzousttrpb6bb8wsnuo9sjrywntsxwoypmfjvqxuvyuwvlmvxprjsovwsrqs9xvqto96vwwtpquorntrurn5pqmtmtrrotsqdpttrqtrmnsvsronomkpnswvtrrrsrnupmpvthquxtrpkdccqoosrtutpvuvq50000eizwsn910toyvoh0zvcvtpfsoywtyvywlesxtrpuqmzxtqojdzuswr95zzzwmtvytptwzvq867512zzxq983omzztqjijhuutpojgd9rpvxvtrqpnlsokjjvtmuvxsnlstsqlvplrpcaropwvqpnmiusxvebnwqpcwvokktzotvrvvpla5k9yzvspssqvuxud8xunmqyrppppokhrifef8afrtvspnli7vsvsrqok8crxw',
        '0ywmzdqzxsyti9kgeihavm4yhrtnmuwzyuuhf5drivzvxqvviquuisfrnikfnoubuxojhd7lvwzqqulxttric53wvrznjfbmzzwhvzkuvyxopmpmthhmlcalmngcijzxzptmoolheiyzxspgbaaxpswpeejfomld61000ijmje7100ddmje71pk7ple9kpqolopond9prlnmmlkmnigd8epompib7mprnemisjgdnpmjhffd79ojjihecb0orppnolkphbhh2000ghmlifabb99a6655niclmpiqoyvwqnqruzo77vnjlprqqqkpeoigjcqsqhnmhihnsflliyvsqc5b7vtttjrptvmpegcgc8xztwlpojtkhea7dbeebehjhea510ihhedea749hml',
        '5ywiocqzyvzzpfohhfd7pf8xelrlisrxvqqeb3fsdpztuottdmqlbkfmleg9jhoenztijeilqwzokqivuljh936rqmwgke9fvvrfsvippstnjlpivedkha9hkkebgezyzsofojkghkyxunkg899tjknkimlkmeg700500kjgf600009dhhb15lh6khb1fjjjliilj50dmkjkllkjh8100honlmjegiopkf98ga44ikeddc9807jfeeeb950konnllghmb3kg0000dggge43000000000fc0ggidjhtouqllwwzs89qgfjqsnmmioamfadcnqohikdgntrenpgyrmldca5sprpfrmoxij8a7924uzpuhqqerjb854baee9afjgc5500fefb413007eff',
        'apqjpzzrqwzvthpggd87pjnvekmecllolijg94bzoysnlikktojhaoqheafifcpzkxndkhxzjqskkpqqqolh869oxlqpwkfeostsousjjrsigimfnjnkekreeeghkhtrwoizxhliomttnnhi88dozznkptsrjc9003l00mjc51690026ca20le70da80bcffnead900ldbabecbc8d000eigggmfhgnoie117000ed477l6303e621c6300edcelgaae89mh270068c877i200050040b3089gbhotryyzmppwn7fnpspjjejhfjcj978ijphdhdbdpvqgsvjzrqpjgcaqimfhlipuhjrb8i55kqmoampelg7g536h9abfihff8h008ee300h0027f7'
      ]
    },
    launch: {
      wave: 'zvssrtunvtpnotippplrtsmfeieaantpmntql78sosglfkki7vtqstmjwvqrjzsqqsrpnkidqnqqillmvsmfrsoqrsorqvopphrmpjlgkkkio5lkkhkjijrokmi7rrtjqqtqftnihulrglovtqgjtoprsrsmnjrsmppolqjqldlmilojdlmq5i8lhfmlgelr543334434334334420',
      bands: [
        'tvwnzrxsymxtkrpyvqqvsqnppqqrqqnryxwvvqnnqpsrpljouupsttsuvrwwvpppsxwuzzvtrqwtpuwmjizywvwvxuqwuztooyzzuxwwxxyurvxwtuwvroqrxwsttuuquuwuxvxwtwnoozxvttuzuwuttzxuuwvvvpqtsrqstrqptvwwtouuuokptuwuqsttsyqwyzusvvuurimvxtuvtssrwrpxrsvwwqrssvwutrrsutxwutrtsqztrzvuwsumyvqqsxtxztrmnmsxvswowtkrpjkfnnlnpqonqocrnlltckufcvytsrmnkpgelinqcb779c84kjjii850ca510100aa810',
        'yzyqxuuvwrxwnsszwsjwvrutrnwvvvttvywvytploosomkebstwuuurtusvvvobaavxtywsqtmpufqrmc9zzxsxxtwnvnzvwwuzunyzwwwxuswvrvqutprmkvuqwtvsbutwaszytut5ltxvqvupxwwpwtsxxtupvqtiysvmsrosgprrormroto5rqqkrdqrqowfstuutqvnve7cxwuwvpuunxtpuotuxtqqptvspuqnhvnzxsvtrphwwpxuwzwvqxxktrvfwwuthwrvwtvssutnxvholqslpvpttvr6uptpy7gtgetsqlppuotfetnvu87444400432112006522121056400',
        'xzyzrzpvtzvxwzyquwduvmztqkxvttssrurrrttkgjqighb9tqztutrruyutog669owoqrlprgktauosb8rrvlwwuzktdqzyzoprhrvwutruyuyowmspmtfftppxtvpasrp3nwpwzn4tvozpxyptvvlxxmvzutiypzeupvnyqpxelnqnxqolwr3rqvguattmioclnwwsorkv56buypysivqdxyvzlstvpnlizwrpzsldvlywyzsnidqzqnqpuvtxtwewtrbuoxthztvlmsjxrplxvdmstwnotntqol4pjwis59nebmnpinrwnsbcsjzs75430000000005000003040050000',
        'lswxkyrynywztwxmyxoltkxmtirujmtxtnorptpkiqsmbf9murvrxummrxxyud58knwoosirsejp7rkmbmtquiuvtsfkfnuxwqlvrxtsnqrvxvvjtnvqkoihznpxrrofksu5nzjpuo6qqovkrtpvysiuxivtqwouivmuoolwqnugegljwqrntp6rosdqbpqnjsffhvsjhpis6leozssqgzxezyqvjsuwmqqiuwtsuphirkurxxqujnvwoeqlpuszougtqmgzsstcuquimscxtlhto5husuofkiupfmfulxhtbbt72corlpnujl97jetqa5c9000000000d7020790a40d4000'
      ]
    }
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const pad = (n) => String(n).padStart(2, '0');
  const clock = (s) => Math.floor(s / 60) + ':' + pad(Math.floor(s % 60));
  const lengthOf = (s) => clock(Math.round(s)); // a 29.7 s clip is a 30 second clip, as the text says
  const timecode = (s, fps) => {
    const frames = Math.floor(s * fps + 1e-6);
    const secs = Math.floor(frames / fps);
    return '00:' + pad(Math.floor(secs / 60)) + ':' + pad(secs % 60) + ':' + pad(frames % fps);
  };
  // Browsers reject vibration before the first tap.
  const buzz = (ms) => { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(ms); };

  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const phone = matchMedia('(max-width: 767px)');
  const canObserve = 'IntersectionObserver' in window;

  $('#year').textContent = new Date().getFullYear();
  document.addEventListener('touchstart', () => {}, { passive: true }); // iPhones only show :active press states when a page listens for touches

  /* ================= Headlines and entrances ================= */

  // Headlines are readable at once in the system font. When Archivo is in, each word takes its fitted width.
  // On a first visit Safari can get here before it has read the page's font rules. It then answers with an empty
  // list, so the question is asked again on the next frame.
  const typeIn = new Promise((resolve) => {
    if (!document.fonts) return;
    let tries = 0;
    const ask = () => document.fonts.load('860 40px Archivo').then((faces) => {
      if (faces.length) {
        root.classList.add('type-in');
        resolve();
      } else if (++tries < 120) requestAnimationFrame(ask);
    }, () => {});
    ask();
  });

  const entrances = $$('.block:not(#headline), .feature-body, .about-body > *, .contact-sub, .contact-body');
  entrances.forEach((node) => { node.setAttribute(node.matches('.block') ? 'data-pull' : 'data-rise', ''); });
  if (canObserve) {
    const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      seen.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    entrances.forEach((node) => seen.observe(node));
  } else entrances.forEach((node) => node.classList.add('is-in'));

  // "+ many more...": plays each time it scrolls into view.
  const more = $('#more');
  if (canObserve) {
    new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry.intersectionRatio >= 0.4) more.classList.add('is-live');
      else if (!entry.isIntersecting) more.classList.remove('is-live');
    }, { threshold: [0, 0.4] }).observe(more);
  } else more.classList.add('is-live');

  /* ================= Section timeline in the header =================
     measure() reads layout once and caches it; render() only writes.
     Each pin has a scroll stop (where its link lands) and an x position on the track.
     The playhead is interpolated between pins, so it sits exactly on a pin when that
     section is at the top of the screen. */
  const PAGE_SECONDS = 252;
  const header = $('.bar');
  const track = $('#track');
  const fill = $('#trackFill');
  const playhead = $('#playhead');
  const bubble = $('#bubble');
  const pageTime = $('#pageTime');
  const ticks = $$('.tick');
  const sections = ticks.map((tick) => $(tick.hash));
  const names = ticks.map((tick) => tick.textContent);

  let tops = [];
  let stops = [];
  let pins = [];
  let maxScroll = 0;
  let trackWidth = 0;
  let here = -1;
  let snapped = -1;
  let frame = 0;

  function measure() {
    const last = ticks.length - 1;
    const bar = header.offsetHeight;
    trackWidth = track.clientWidth;
    maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
    tops = sections.map((section) => section.getBoundingClientRect().top + window.scrollY - bar);
    stops = tops.map((top) => clamp(top, 0, maxScroll));
    stops[0] = 0;
    stops[last] = Math.min(stops[last], maxScroll);
    if (phone.matches) {
      pins = ticks.map((_, i) => (i + 0.5) / ticks.length * trackWidth);
    } else {
      const gap = 74; // keeps the labels apart
      pins = stops.map((stop) => maxScroll ? stop / maxScroll * trackWidth : 0);
      for (let i = 1; i <= last; i++) pins[i] = Math.max(pins[i], pins[i - 1] + gap);
      pins[last] = trackWidth;
      for (let i = last - 1; i > 0; i--) pins[i] = Math.min(pins[i], pins[i + 1] - gap);
      ticks.forEach((tick, i) => tick.style.setProperty('--x', pins[i].toFixed(1) + 'px'));
    }
    requestRender();
  }

  function render() {
    frame = 0;
    const y = clamp(window.scrollY, 0, maxScroll);
    const last = stops.length - 1;
    let seg = 0;
    while (seg < last - 1 && y >= stops[seg + 1]) seg++;
    const span = stops[seg + 1] - stops[seg];
    const x = pins[seg] + clamp(span > 0 ? (y - stops[seg]) / span : 0, 0, 1) * (pins[seg + 1] - pins[seg]);
    const from = pins[0];
    const width = pins[last] - from;
    fill.style.transform = 'scaleX(' + (width ? (x - from) / width : 0).toFixed(4) + ')';
    playhead.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    pageTime.textContent = timecode((maxScroll ? y / maxScroll : 0) * PAGE_SECONDS, 24);

    let now = 0;
    const marker = y + window.innerHeight * 0.3;
    tops.forEach((top, i) => { if (top <= marker) now = i; });
    if (maxScroll && maxScroll - y < 2) now = last;
    if (now !== here) {
      if (here >= 0) ticks[here].removeAttribute('aria-current');
      ticks[now].setAttribute('aria-current', 'location');
      here = now;
      bubble.textContent = names[now];
    }
    openingScene();
  }
  function requestRender() { if (!frame) frame = requestAnimationFrame(render); }

  let grab = null;      // pointer x where a press began
  let scrubbing = false;
  let justScrubbed = false;

  function scrubPage(event, smooth) {
    let x = clamp(event.clientX - track.getBoundingClientRect().left, pins[0], pins[pins.length - 1]);
    // Section dots pull the playhead in when it gets close.
    const near = pins.findIndex((pin) => Math.abs(pin - x) < (phone.matches ? 11 : 9));
    if (near >= 0) x = pins[near];
    if (near !== snapped) {
      if (snapped >= 0) ticks[snapped].classList.remove('is-snapped');
      if (near >= 0 && scrubbing) { ticks[near].classList.add('is-snapped'); buzz(8); }
      snapped = near;
    }
    let i = 0;
    while (i < pins.length - 2 && x >= pins[i + 1]) i++;
    const width = pins[i + 1] - pins[i];
    const top = stops[i] + (width > 0 ? (x - pins[i]) / width : 0) * (stops[i + 1] - stops[i]);
    window.scrollTo({ top, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
  }
  function endScrub() {
    if (grab === null) return;
    grab = null;
    justScrubbed = scrubbing;
    scrubbing = false;
    root.classList.remove('is-scrubbing');
    if (snapped >= 0) ticks[snapped].classList.remove('is-snapped');
    snapped = -1;
    setTimeout(() => { justScrubbed = false; }, 0); // the click after a drag lands before this
  }
  track.addEventListener('dragstart', (event) => event.preventDefault());
  track.addEventListener('pointerdown', (event) => { if (event.button === 0 && event.isPrimary) grab = event.clientX; });
  track.addEventListener('pointermove', (event) => {
    if (grab === null || !event.isPrimary) return;
    if (!scrubbing) {
      if (Math.abs(event.clientX - grab) < (event.pointerType === 'mouse' ? 5 : 14)) return; // a thumb rolls a little on every tap
      scrubbing = true;
      track.setPointerCapture(event.pointerId);
      root.classList.add('is-scrubbing');
    }
    scrubPage(event);
  });
  addEventListener('pointerup', endScrub);
  addEventListener('pointercancel', endScrub);
  track.addEventListener('click', (event) => {
    if (justScrubbed) event.preventDefault();
    else if (!event.target.closest('.tick')) scrubPage(event, true);
    else steering = performance.now() + 1400;
  }, true);

  /* On phones the bar slides away while a reel plays or the page is read downwards,
     and comes back on the first scroll up. */
  let steering = 0; // ignore scrolls started by the bar itself
  let lastY = window.scrollY;
  let travel = 0;
  function tuck(away) { header.classList.toggle('is-tucked', away || !!playing); }
  function watchScroll() {
    requestRender();
    const y = window.scrollY;
    const step = y - lastY;
    lastY = y;
    if (!phone.matches || scrubbing || performance.now() < steering) return;
    travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
    if (y < 120 || y > maxScroll - 120 || travel < -14) tuck(false);
    else if (travel > 48) tuck(true);
  }
  addEventListener('scroll', watchScroll, { passive: true });
  addEventListener('resize', measure, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body); // late fonts, open rows

  /* "The first three seconds": words light up as the ruler is scrolled through. */
  const opening = $('#opening');
  const openingWords = $$('.ln > span', opening);
  const openingHead = $('#openingHead');
  let openingBox = null;
  if (canObserve) {
    new IntersectionObserver((entries) => { openingBox = entries[0].isIntersecting; requestRender(); }, { rootMargin: '20% 0px' }).observe(opening);
  } else openingBox = true;
  function openingScene() {
    if (!openingBox) return;
    const box = opening.getBoundingClientRect();
    const view = window.innerHeight;
    const part = calm.matches ? 1 : clamp((view * 0.86 - box.top) / (view * 0.34 + box.height * 0.6), 0, 1);
    openingHead.style.transform = 'translate3d(' + (part * 100).toFixed(2) + '%,0,0)';
    openingWords.forEach((word, i) => word.classList.toggle('is-lit', part * openingWords.length > i + 0.35));
  }

  /* ================= Playback core =================
     Everything that can play registers here: the monitor, four reels and YouTube.
     One plays at a time, and all of them share one sound switch. */
  const YT = 'https://www.youtube-nocookie.com';
  const players = [];
  let playing = null;   // the player that is running now
  let muted = false;
  let ytFrame = null;

  const tellYouTube = (what) => ytFrame.contentWindow.postMessage('{"event":"command","func":"' + what + '","args":""}', YT);
  function pauseOthers(current) {
    players.forEach((player) => { if (player !== current) player.video.pause(); });
    if (ytFrame && ytFrame !== current) tellYouTube('pauseVideo');
  }

  const SPEAKER = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6.500h3L9 3v12l-4-3.500H2z"/><path class="on" d="M11.800 6.200a4 4 0 010 5.600M13.900 4a7 7 0 010 10"/><path class="off" d="M12 6.800l4.400 4.400M16.400 6.800L12 11.200"/></svg>';
  const meters = [];
  function soundButton(button) {
    button.innerHTML = SPEAKER + '<span class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="label"></span>';
    button.hidden = false;
    button.addEventListener('click', () => setMuted(!muted));
    const meter = { button, bars: $$('.meter i', button) };
    meters.push(meter);
    return meter;
  }
  function setMuted(value) {
    muted = value;
    root.classList.toggle('is-muted', muted);
    players.forEach((player) => { player.video.muted = muted; });
    if (ytFrame) tellYouTube(muted ? 'mute' : 'unMute');
    meters.forEach(({ button }) => {
      button.querySelector('.label').textContent = muted ? 'Sunet oprit' : 'Sunet pornit';
      button.setAttribute('aria-label', muted ? 'Sunet oprit. Pornește-l pentru toate clipurile' : 'Sunet pornit. Oprește-l pentru toate clipurile');
    });
    if (muted) restMeters();
  }
  function restMeters() {
    meters.forEach(({ button, bars }) => {
      if (!button.classList.contains('is-hot')) return;
      button.classList.remove('is-hot');
      bars.forEach((bar) => { bar.style.transform = ''; });
    });
  }
  function driveMeters(player) {
    const data = LEVELS[player.clip().id];
    const audible = data && !muted && !player.video.paused && !player.video.seeking && player.video.readyState > 2;
    if (!audible) { restMeters(); return; }
    const at = player.clip().local * 10;
    const i = Math.floor(at);
    meters.forEach((meter) => {
      if (meter.owner && meter.owner !== player) return;
      meter.button.classList.add('is-hot');
      meter.bars.forEach((bar, b) => {
        const one = parseInt(data.bands[b][i] || '0', 36);
        const two = parseInt(data.bands[b][i + 1] || '0', 36);
        bar.style.transform = 'scaleY(' + (0.14 + (one + (two - one) * (at - i)) / 35 * 0.86).toFixed(3) + ')';
      });
    });
  }

  // One frame loop, running only while something plays.
  function tick() {
    if (!playing) return;
    playing.show();
    driveMeters(playing);
    requestAnimationFrame(tick);
  }

  /* 24 stills in one sheet, shown instantly while a video is still seeking. */
  function makeStrip(url, length) {
    const image = el('img', { alt: '', decoding: 'async', draggable: false });
    const box = el('div', { className: 'strip' }, image);
    box.setAttribute('aria-hidden', 'true');
    let wanted = false;
    let ready = false; // decoded, so showing it never costs a frame
    image.addEventListener('load', () => image.decode().catch(() => {}).then(() => { ready = true; if (wanted) box.classList.add('is-on'); }));
    return {
      box,
      load() { if (url && !image.src) image.src = url; },
      at(seconds) {
        const n = clamp(Math.floor(seconds / length * 24), 0, 23);
        image.style.transform = 'translate3d(' + (-(n % 6) * 100 / 6).toFixed(3) + '%,' + (-Math.floor(n / 6) * 25) + '%,0)';
        wanted = true;
        this.load();
        if (ready) box.classList.add('is-on');
      },
      hide() { wanted = false; box.classList.remove('is-on'); }
    };
  }

  /* Wraps a <video>: loading by intent, seeking that never queues up, shared events. */
  function makePlayer(video, hooks) {
    let wanted = null;
    const player = {
      video,
      warm(level) { // none > metadata > auto, never back down
        const order = ['none', 'metadata', 'auto'];
        if (order.indexOf(level) <= order.indexOf(video.preload)) return;
        video.preload = level;
        if (video.readyState === 0 && video.networkState !== 2 && video.paused) video.load();
      },
      seek(seconds) { // one seek at a time; the newest request waits for the current one
        wanted = seconds;
        if (video.readyState < 1 || video.seeking) return;
        video.currentTime = wanted;
        wanted = null;
      },
      settled: () => wanted === null && !video.seeking,
      play() {
        pauseOthers(player); // before starting, so two sounds never overlap
        const started = video.play();
        if (started) started.catch(() => hooks.sync(false));
      },
      ...hooks
    };
    const flush = () => { if (wanted !== null) player.seek(wanted); else hooks.settle(); };
    video.addEventListener('loadedmetadata', () => { if (wanted !== null) player.seek(wanted); });
    video.addEventListener('seeked', flush);
    video.addEventListener('playing', () => { if (player.settled()) hooks.settle(); });
    const busy = (on) => video.parentElement.classList.toggle('is-loading', on);
    video.addEventListener('waiting', () => busy(true));
    ['playing', 'pause', 'error'].forEach((type) => video.addEventListener(type, () => busy(false)));
    video.addEventListener('play', () => {
      pauseOthers(player);
      playing = player;
      tuck(true);
      hooks.sync(true);
      requestAnimationFrame(tick);
    });
    video.addEventListener('pause', () => {
      if (playing === player) { playing = null; restMeters(); tuck(false); }
      hooks.sync(false);
      hooks.show();
    });
    players.push(player);
    return player;
  }

  // Pauses a video once it has been on screen and then leaves it.
  const watchers = new Map();
  const leaving = canObserve && new IntersectionObserver((entries) => entries.forEach((entry) => {
    const watched = watchers.get(entry.target);
    if (entry.intersectionRatio >= 0.45) watched.seen = true;
    else if (watched.seen) { watched.seen = false; watched.player.video.pause(); }
  }), { threshold: [0, 0.2, 0.45, 0.7] });
  function pauseWhenGone(node, player) {
    watchers.set(node, { player, seen: false });
    if (leaving) leaving.observe(node);
  }

  /* ================= Reels ================= */
  const stage = $('#stage');
  const row = $('#reels');
  const articles = $$('.reel', row);
  let open = -1;
  stage.style.setProperty('--n', articles.length);

  const reels = articles.map((article, index) => {
    const id = article.id.replace('reel-', '');
    const length = Number(article.dataset.length);
    const cuts = (article.dataset.cuts || '').split(' ').filter(Boolean).map(Number);
    const box = $('.player', article);
    const video = $('video', article);
    const title = $('h3', article).textContent;
    const strip = makeStrip(article.dataset.strip, length);
    const shots = [0, ...cuts].map((from, i) => ({ from, to: cuts[i] === undefined ? length : cuts[i] }));
    let started = false; // until the first play, a mouse skims through the reel
    article.style.setProperty('--i', index);

    const toggle = el('button', { type: 'button', className: 'player-toggle' }, el('span', { className: 'glyph' }));
    const tag = el('span', { className: 'tag', textContent: title });
    tag.setAttribute('aria-hidden', 'true');
    const spot = el('span', { className: 'spot' });
    video.controls = false;
    box.append(strip.box, spot, tag, toggle, el('span', { className: 'trim' }), el('span', { className: 'trim' }));

    // Controls: a seek bar cut where the edit is cut, the time, and the sound switch.
    const bar = (extra) => el('div', { className: 'shots-bar' + extra }, ...shots.map((shot) => {
      const piece = el('i');
      piece.style.flexGrow = (shot.to - shot.from).toFixed(2);
      return piece;
    }));
    const done = bar(' shots-bar--on');
    const head = el('div', { className: 'seek-head' });
    const range = el('input', { type: 'range', min: 0, max: Math.round(length * 10), step: 1, value: 0 });
    range.setAttribute('aria-label', 'Derulează ' + title);
    const time = el('span', { className: 'time' });
    const sound = el('button', { type: 'button', className: 'sound' });
    const seek = el('div', { className: 'seek' }, bar(''), done, head, range);
    const deck = el('div', { className: 'deck' }, el('div', { className: 'deck-row' }, seek, time, sound));
    const slate = el('p', { className: 'slate', textContent: $('.views strong', article).textContent });
    slate.setAttribute('aria-hidden', 'true');
    box.after(deck, slate);
    const meter = soundButton(sound);

    function paint(seconds) {
      const part = clamp(seconds / length, 0, 1) * 100;
      done.style.setProperty('--p', part.toFixed(2) + '%');
      head.style.transform = 'translate3d(' + part.toFixed(2) + '%,0,0)';
      range.value = Math.round(seconds * 10);
      range.setAttribute('aria-valuetext', clock(seconds) + ' din ' + lengthOf(length));
      const text = clock(seconds) + ' / ' + lengthOf(length);
      if (time.textContent !== text) time.textContent = text;
    }

    const player = makePlayer(video, {
      clip: () => ({ id, local: video.currentTime }),
      show() { paint(video.currentTime); inspectorShot(reel, video.currentTime); },
      settle() { strip.hide(); },
      sync(on) {
        box.classList.toggle('is-playing', on);
        row.classList.toggle('is-watching', on);
        toggle.setAttribute('aria-label', (on ? 'Oprește ' : 'Pornește ') + title);
        if (on) setOpen(index);
      }
    });
    meter.owner = player;
    pauseWhenGone(box, player);

    const reel = {
      id, title, index, length, cuts, shots, article, box, video, strip, player,
      src: $('source', video) ? $('source', video).src : video.src,
      poster: video.dataset.poster,
      playFrom(seconds) {
        started = true;
        player.warm('auto');
        if (seconds !== undefined && Math.abs(video.currentTime - seconds) > 0.05) {
          strip.at(seconds);
          player.seek(seconds);
        }
        player.play();
      },
      toggle() {
        if (!video.paused) video.pause();
        else reel.playFrom(started ? undefined : 0);
      }
    };

    toggle.addEventListener('click', () => {
      setOpen(index);
      if (phone.matches) slideTo(index, true); // a tap on the peeking reel brings it in
      reel.toggle();
    });
    const scrubTo = (seconds) => {
      started = true;
      player.warm('auto');
      if (video.paused) strip.at(seconds);
      player.seek(seconds);
      paint(seconds);
    };
    range.addEventListener('input', () => scrubTo(range.value / 10)); // keyboard and screen readers
    // Pointers are read here instead, because iPhones ignore taps on a slider's track.
    const point = (event) => {
      const rect = seek.getBoundingClientRect();
      scrubTo(clamp((event.clientX - rect.left) / rect.width, 0, 1) * length);
    };
    seek.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      seek.setPointerCapture(event.pointerId);
      seek.classList.add('is-held');
      point(event);
    });
    seek.addEventListener('pointermove', (event) => { if (seek.classList.contains('is-held')) point(event); });
    ['pointerup', 'pointercancel'].forEach((type) => seek.addEventListener(type, () => seek.classList.remove('is-held')));
    article.addEventListener('focusin', () => { if (!phone.matches) setOpen(index); });

    // Mouse only: hovering opens a slice, moving across the open one skims through it.
    let intent = 0;
    toggle.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      strip.load();
      player.warm('metadata');
      if (!phone.matches && !(playing && playing !== player)) intent = setTimeout(() => setOpen(index), 110);
    });
    toggle.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = toggle.getBoundingClientRect();
      const x = event.clientX - rect.left;
      spot.style.transform = 'translate3d(' + x.toFixed(0) + 'px,' + (event.clientY - rect.top).toFixed(0) + 'px,0)';
      if (started || open !== index || calm.matches) return;
      const seconds = clamp(x / rect.width, 0, 1) * length;
      strip.at(seconds);
      paint(seconds);
    });
    toggle.addEventListener('pointerleave', () => {
      clearTimeout(intent);
      if (!started) { strip.hide(); paint(video.currentTime); }
    });
    toggle.addEventListener('pointerdown', () => player.warm('auto'), { passive: true });

    paint(0);
    player.sync(false);
    return reel;
  });

  // Posters, then a reel's metadata, load shortly before they are needed, and never before the hero is done.
  const showPosters = () => reels.forEach(({ video }) => { if (!video.poster) video.poster = video.dataset.poster; });
  function loadNearby() {
    removeEventListener('scroll', loadNearby);
    removeEventListener('load', loadNearby);
    if (!canObserve) { showPosters(); return; }
    const posters = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      showPosters();
      posters.disconnect();
    }, { rootMargin: '600px 0px' });
    posters.observe(row);
    const near = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      reels.find((reel) => reel.box === entry.target).player.warm('metadata');
      near.unobserve(entry.target);
    }), { rootMargin: '600px 0px' });
    reels.forEach((reel) => near.observe(reel.box));
  }
  if (document.readyState === 'complete') loadNearby();
  else {
    addEventListener('load', loadNearby);
    addEventListener('scroll', loadNearby, { passive: true });
  }

  function setOpen(index) {
    if (index === open) return;
    open = index;
    stage.style.setProperty('--a', index);
    articles.forEach((article, i) => article.classList.toggle('is-open', i === index));
  }

  /* Phones: the row is a native swipe carousel. The pager mirrors it. */
  const pager = $('#pager');
  const count = el('p');
  const pages = reels.map((reel) => {
    const button = el('button', { type: 'button' }, el('i'));
    button.setAttribute('aria-label', 'Arată ' + reel.title);
    button.addEventListener('click', () => slideTo(reel.index, true));
    return button;
  });
  pager.append(...pages, count);
  pager.hidden = false;

  function slideTo(index, smooth) {
    const left = articles[index].offsetLeft - articles[0].offsetLeft;
    row.scrollTo({ left, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
  }
  let rowFrame = 0;
  function readRow() {
    rowFrame = 0;
    if (!phone.matches) return;
    const last = reels.length - 1;
    const x = row.scrollLeft;
    const rests = articles.map((article) => Math.min(article.offsetLeft - articles[0].offsetLeft, row.scrollWidth - row.clientWidth));
    let from = 0;
    while (from < last - 1 && x >= rests[from + 1]) from++;
    const at = from + clamp((x - rests[from]) / Math.max(1, rests[from + 1] - rests[from]), 0, 1);
    pages.forEach((page, i) => {
      page.firstChild.style.setProperty('--on', clamp(at - i + 1, 0, 1).toFixed(3));
      if (i === Math.round(at)) page.setAttribute('aria-current', 'true'); else page.removeAttribute('aria-current');
    });
    setOpen(Math.round(at));
    const text = Math.round(at) === last ? (last + 1) + ' din ' + (last + 1) + ', deocamdată' : (Math.round(at) + 1) + ' din ' + (last + 1);
    if (count.textContent !== text) count.textContent = text;
  }
  row.addEventListener('scroll', () => { if (!rowFrame) rowFrame = requestAnimationFrame(readRow); }, { passive: true });
  phone.addEventListener('change', readRow);
  setOpen(Math.max(0, articles.findIndex((article) => '#' + article.id === location.hash)));
  readRow();

  // Brings a reel on screen and plays it. play() runs inside the tap, which phones require.
  function jumpTo(reel, seconds) {
    setOpen(reel.index);
    if (phone.matches) slideTo(reel.index, false);
    steering = performance.now() + 1400;
    const rect = reel.box.getBoundingClientRect();
    const space = window.innerHeight - rect.height;
    const top = window.scrollY + rect.top - (phone.matches ? clamp(space / 2, 8, 90) : Math.max(parseInt(getComputedStyle(root).scrollPaddingTop, 10) + 16, space / 2));
    window.scrollTo({ top, behavior: calm.matches ? 'instant' : 'smooth' });
    reel.playFrom(seconds);
  }

  /* ================= Hero: all four reels as one showreel ================= */
  const monitor = $('#monitor');
  const still = $('#monitorStill');
  const timeline = $('#timeline');
  const reelName = $('#reelName');
  const reelTime = $('#reelTime');
  // A clip whose link matches no reel is left out, so one wrong name cannot stop everything below.
  const clips = $$('.clip', timeline).filter((clip) => {
    const known = reels.some((reel) => '#reel-' + reel.id === clip.hash);
    if (!known) { clip.remove(); console.warn('Hero timeline: no reel on the page has the id "' + clip.hash.slice(1) + '"'); }
    return known;
  });
  const sequence = clips.map((clip) => reels.find((reel) => '#reel-' + reel.id === clip.hash));
  const starts = sequence.map((_, i) => sequence.slice(0, i).reduce((sum, reel) => sum + reel.length, 0));
  const total = sequence.reduce((sum, reel) => sum + reel.length, 0);
  const allCuts = sequence.flatMap((reel, i) => [starts[i], ...reel.cuts.map((cut) => starts[i] + cut)]);
  const monitorStrips = sequence.map((reel) => makeStrip(reel.article.dataset.strip, reel.length));
  const screen = el('video', { playsInline: true, preload: 'none', width: 720, height: 1280 });
  const button = el('button', { type: 'button', className: 'monitor-play', id: 'monitorPlay' }, el('span', { className: 'glyph' }));
  let pos = 0;          // showreel position in seconds
  let live = -1;        // clip under the playhead
  let loaded = -1;      // clip the monitor's <video> holds
  let rolling = false;  // the opening run is on

  screen.setAttribute('playsinline', '');
  screen.setAttribute('aria-hidden', 'true');
  $('#monitorPlay').replaceWith(button);
  still.after(screen, ...monitorStrips.map((strip) => strip.box));

  // Draw real cuts and audio into each clip.
  clips.forEach((clip, i) => {
    const reel = sequence[i];
    clip.append(...reel.cuts.map((cut) => {
      const mark = el('i');
      mark.style.left = (cut / reel.length * 100).toFixed(2) + '%';
      return mark;
    }));
    const wave = LEVELS[reel.id] && LEVELS[reel.id].wave;
    if (!wave) return;
    const d = [...wave].map((digit, x) => {
      const h = Math.max(1, parseInt(digit, 36) / 35 * 19);
      return 'M' + (x + 0.5) + ' ' + (20 - h).toFixed(1) + 'v' + (h * 2).toFixed(1);
    }).join('');
    clip.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 ' + wave.length + ' 40" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>');
  });
  timeline.style.setProperty('--total', total);
  const scale = el('div', { className: 'scale' });
  for (let s = 30; s < total; s += 30) {
    const label = el('span', { textContent: clock(s) });
    label.style.left = (s / total * 100).toFixed(2) + '%';
    scale.append(label);
  }
  const headLine = el('div', { className: 'head' });
  const ghost = el('div', { className: 'ghost' });
  const scrub = el('div', { className: 'scrub', tabIndex: 0 });
  scrub.setAttribute('role', 'slider');
  scrub.setAttribute('aria-label', 'Poziția în showreel');
  scrub.setAttribute('aria-valuemin', 0);
  scrub.setAttribute('aria-valuemax', Math.round(total));
  // The slider replaces the plain links, which stay for visitors without JavaScript.
  clips.forEach((clip) => { clip.tabIndex = -1; clip.setAttribute('aria-hidden', 'true'); });
  timeline.append(scale, ghost, headLine, scrub);
  timeline.setAttribute('role', 'group');

  const inPlace = () => monitor.clientWidth >= 230; // big enough to watch; phones play the reel below
  function locate(t) {
    const at = clamp(t, 0, total - 0.02);
    let i = starts.length - 1;
    while (i > 0 && at < starts[i]) i--;
    return [i, at - starts[i]];
  }
  function showFrame(t) { // the still for a moment in the showreel, without moving the playhead
    const [i, local] = locate(t);
    monitor.classList.add('is-skimming');
    if (still.dataset.clip !== String(i)) {
      still.dataset.clip = i;
      still.removeAttribute('srcset');
      still.src = sequence[i].poster;
    }
    monitorStrips.forEach((strip, n) => { if (n === i) strip.at(local); else strip.hide(); });
  }
  function clearFrame() {
    monitor.classList.remove('is-skimming');
    monitorStrips.forEach((strip) => strip.hide());
  }
  function mark(t) { // playhead, clip name and timecode
    pos = clamp(t, 0, total);
    const [i, local] = locate(pos);
    headLine.style.transform = 'translate3d(' + (pos / total * 100).toFixed(3) + '%,0,0)';
    reelTime.textContent = timecode(pos, 25); // the reels are 25 fps
    if (i !== live) {
      if (live >= 0) clips[live].classList.remove('is-live');
      clips[i].classList.add('is-live');
      reelName.textContent = sequence[i].title;
      live = i;
    }
    scrub.setAttribute('aria-valuenow', Math.round(pos));
    scrub.setAttribute('aria-valuetext', sequence[i].title + ', ' + clock(local) + ' din ' + lengthOf(sequence[i].length));
  }

  const reelPlayer = makePlayer(screen, {
    clip: () => ({ id: sequence[Math.max(loaded, 0)].id, local: screen.currentTime }),
    show() { if (loaded >= 0 && !screen.ended && reelPlayer.settled()) mark(starts[loaded] + screen.currentTime); },
    settle() { if (loaded >= 0) { screen.classList.add('is-ready'); clearFrame(); } },
    sync(on) {
      monitor.classList.toggle('is-playing', on);
      button.setAttribute('aria-label', on ? 'Oprește showreelul' : 'Pornește showreelul');
      $$('.key').forEach((key) => key.classList.toggle('is-lit', on && key.dataset.key === 'l'));
      if (!on && !screen.ended) screen.playbackRate = 1; // the next clip keeps the speed
    }
  });
  pauseWhenGone(monitor, reelPlayer);

  function load(i) {
    if (loaded === i) return;
    loaded = i;
    screen.classList.remove('is-ready');
    screen.src = sequence[i].src;
    screen.muted = muted;
  }
  function roll(t = pos) {
    stopRun();
    const [i, local] = locate(t >= total - 0.05 ? 0 : t);
    mark(starts[i] + local);
    if (!inPlace()) { jumpTo(sequence[i], local); return; }
    showFrame(starts[i] + local);
    const rate = screen.playbackRate;
    load(i);
    reelPlayer.warm('auto');
    reelPlayer.seek(local);
    reelPlayer.play();
    screen.playbackRate = rate;
  }
  screen.addEventListener('ended', () => {
    if (loaded < sequence.length - 1) roll(starts[loaded + 1]);
    else { mark(0); showFrame(0); monitor.classList.remove('is-skimming'); }
  });
  function toggleReel() { if (screen.paused) roll(); else screen.pause(); }
  button.addEventListener('click', toggleReel);

  // Once the hand rests, swap the preview still for the exact frame.
  let restTimer = 0;
  function settleOn(t) {
    clearTimeout(restTimer);
    if (!inPlace() || !mouse.matches) return;
    restTimer = setTimeout(() => {
      const [i, local] = locate(t);
      load(i);
      reelPlayer.warm('auto');
      reelPlayer.seek(local);
    }, 160);
  }

  const timeAt = (event) => {
    const rect = timeline.getBoundingClientRect();
    return clamp((event.clientX - rect.left) / rect.width, 0, 1) * total;
  };
  let hold = null; // { x, moved, resume }
  scrub.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    stopRun();
    hold = { x: event.clientX, moved: false, resume: !screen.paused, cut: -1 };
    if (event.pointerType === 'mouse') scrub.setPointerCapture(event.pointerId);
  });
  scrub.addEventListener('pointermove', (event) => {
    const t = timeAt(event);
    if (!hold) {
      if (event.pointerType !== 'mouse' || !screen.paused || rolling) return;
      ghost.classList.add('is-on');
      ghost.style.transform = 'translate3d(' + (t / total * 100).toFixed(3) + '%,0,0)';
      showFrame(t);
      return;
    }
    if (!hold.moved && Math.abs(event.clientX - hold.x) < 4) return;
    if (!hold.moved) { hold.moved = true; screen.pause(); ghost.classList.remove('is-on'); screen.classList.remove('is-ready'); }
    mark(t);
    showFrame(t);
    const cut = allCuts.filter((at) => at <= t).length;
    if (hold.cut >= 0 && cut !== hold.cut) buzz(6); // feel each cut pass under the thumb
    hold.cut = cut;
  });
  function letGo(event) {
    if (!hold) return;
    const { moved, resume } = hold;
    hold = null;
    if (event.type === 'pointercancel') { // the browser took over, for example to scroll
      if (moved && screen.paused) monitor.classList.remove('is-skimming');
      return;
    }
    const t = timeAt(event);
    if (!moved && (event.pointerType === 'mouse' || inPlace())) roll(t);
    else if (moved && resume) roll(t);
    else { mark(t); showFrame(t); settleOn(t); }
    if (screen.paused) monitor.classList.remove('is-skimming');
  }
  scrub.addEventListener('pointerup', letGo);
  scrub.addEventListener('pointercancel', letGo);
  scrub.addEventListener('pointerleave', () => {
    if (!ghost.classList.contains('is-on')) return;
    ghost.classList.remove('is-on');
    if (!screen.paused) return;
    if (screen.classList.contains('is-ready') || pos === 0) clearFrame(); else showFrame(pos);
    monitor.classList.remove('is-skimming');
    if (pos === 0 && still.dataset.clip !== '0') { still.dataset.clip = 0; still.src = sequence[0].poster; }
  });

  function nudge(t) {
    stopRun();
    const at = clamp(t, 0, total - 0.05);
    if (!screen.paused) { roll(at); return; }
    mark(at);
    showFrame(at);
    monitor.classList.remove('is-skimming');
    settleOn(at);
  }
  scrub.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 5 : 1;
    const keys = {
      ArrowRight: () => nudge(pos + step), ArrowLeft: () => nudge(pos - step),
      ArrowUp: () => nudge(allCuts.find((cut) => cut > pos + 0.05) || pos), // next cut: on a slider, up means further
      ArrowDown: () => nudge(allCuts.filter((cut) => cut < pos - 0.05).pop() || 0),
      PageUp: () => nudge(pos + 10), PageDown: () => nudge(pos - 10),
      Home: () => nudge(0), End: () => nudge(total - 0.5),
      Enter: toggleReel, ' ': toggleReel
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  });

  /* The opening run: a highlight runs over the headline while the playhead crosses the
     whole showreel once. No word is ever hidden. It runs once, any touch ends it, and it is
     skipped when the page took long to load, because by then the visitor is already reading. */
  const RUN = 2500;
  const FADE = 200;
  // How the playhead crosses the timeline: fast start, slow finish. A higher power is a stronger slowdown.
  const glide = (part) => 1 - (1 - part) ** 3;
  // The pink highlight wipes over each word but the last, which is always pink. Every wipe starts fast and
  // lands softly; as one word fills, the word before it empties. Times are shares of the run.
  const words = $$('#headline .ln:not(.ln--plate) > span');
  const WIPE = 0.18;
  const says = [0, 0.096, 0.2, 0.316, 0.448, 0.6]; // when each word starts, then when the last one empties
  const wiped = (part, i) => glide(clamp((part - says[i]) / WIPE, 0, 1)).toFixed(4);
  let endRun = null;
  function stopRun() { if (endRun) endRun(); }
  function run() {
    if (calm.matches || window.scrollY > 40 || document.hidden || performance.now() > 3000) return;
    const line = navigator.connection || {};
    const slow = line.saveData || /2g|3g/.test(line.effectiveType || '') || performance.now() > 1500;
    const sheet = el('img', { alt: '' });
    if (!slow) sheet.src = 'assets/img/montage.webp';
    const box = el('div', { className: 'montage' }, sheet);
    box.style.visibility = 'hidden';
    still.after(box);
    words.forEach((word) => { word.dataset.word = word.textContent; });
    root.classList.add('is-rolling');
    rolling = true;
    let begun = 0;
    let shot = -1;
    let raf = 0;
    endRun = () => {
      endRun = null;
      rolling = false;
      cancelAnimationFrame(raf);
      root.classList.remove('is-rolling');
      words.forEach((word) => { word.style.removeProperty('--in'); word.style.removeProperty('--gone'); });
      box.remove();
      headLine.style.opacity = '';
      mark(0);
    };
    const step = (now) => {
      begun = begun || now;
      const over = now - begun - RUN; // after landing it fades out, then back in at 0:00
      if (over >= FADE) {
        endRun();
        headLine.animate([{ opacity: 0 }, { opacity: 1 }], 300);
        return;
      }
      if (over > 0) headLine.style.opacity = (1 - over / FADE).toFixed(2);
      const part = Math.min(1, (now - begun) / RUN);
      words.forEach((word, i) => {
        word.style.setProperty('--in', wiped(part, i));
        word.style.setProperty('--gone', wiped(part, i + 1));
      });
      const n = Math.min(11, Math.floor(part * 12));
      if (n !== shot && sheet.complete && sheet.naturalWidth) {
        shot = n;
        box.style.visibility = '';
        sheet.style.transform = 'translate3d(' + (-(n % 6) * 100 / 6).toFixed(3) + '%,' + (-Math.floor(n / 6) * 50) + '%,0)';
      }
      headLine.style.transform = 'translate3d(' + (glide(part) * 100).toFixed(2) + '%,0,0)';
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  mark(0);
  reelPlayer.sync(false);
  typeIn.then(run);

  // The font changes the page height while the browser is still scrolling to the #section in the address.
  const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target && !performance.getEntriesByType('navigation').some((entry) => entry.type === 'back_forward')) {
    let moved = false;
    ['wheel', 'touchstart', 'keydown'].forEach((type) => addEventListener(type, () => { moved = true; }, { once: true, passive: true }));
    const land = () => requestAnimationFrame(() => { if (!moved) target.scrollIntoView({ behavior: 'instant' }); });
    typeIn.then(land);
    addEventListener('load', () => setTimeout(land, 100), { once: true });
  }

  /* ================= J, K and L =================
     L plays, and again goes faster. K stops. J steps back two seconds.
     They act on the monitor in the hero or the open reel in Work, and only after one of them was
     clicked or reached with Tab, so they never surprise someone who uses the keyboard to read. */
  const keycaps = $('#keys');
  keycaps.hidden = false;
  function press(key, target) {
    const video = target.player.video;
    if (key === 'k') { video.pause(); video.playbackRate = 1; }
    if (key === 'l') {
      if (video.paused) target.play(); else video.playbackRate = video.playbackRate >= 2 ? 2 : video.playbackRate + 0.5;
    }
    if (key === 'j') target.back();
  }
  const heroTarget = { player: reelPlayer, play: () => roll(), back: () => nudge(pos - 2) };
  const reelTarget = (reel) => ({ player: reel.player, play: () => reel.playFrom(), back: () => {
    const to = Math.max(0, reel.video.currentTime - 2);
    if (reel.video.paused) reel.strip.at(to);
    reel.player.warm('auto');
    reel.player.seek(to);
  } });
  keycaps.addEventListener('click', (event) => {
    const key = event.target.closest('.key');
    if (key) press(key.dataset.key, heroTarget);
  });
  const typing = (event) => event.metaKey || event.ctrlKey || event.altKey || inspector.open || /^(text|textarea|email|search)$/.test(event.target.type || '');
  addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (!'jkl'.includes(key) || key.length !== 1 || event.repeat || typing(event)) return;
    if (!event.target.closest('#hero, #stage')) return;
    const half = window.innerHeight / 2;
    const inView = (node) => { const rect = node.getBoundingClientRect(); return rect.top < half && rect.bottom > half; };
    if (inView($('#hero'))) {
      const cap = $('.key[data-key="' + key + '"]');
      cap.classList.add('is-down');
      setTimeout(() => cap.classList.remove('is-down'), 120);
      press(key, heroTarget);
    } else if (inView(stage)) press(key, reelTarget(reels[open]));
  });

  /* ================= Breakdown: side panel, or bottom sheet on phones ================= */
  const inspector = $('#inspector');
  const sheet = $('#sheet');
  const sheetBody = $('#sheetBody');
  const shotList = $('#shots');
  let inspected = null;
  let opener = null;
  let nowShot = -1;

  function inspectorShot(reel, seconds) {
    if (reel !== inspected || !inspector.open) return;
    const n = reel.shots.filter((shot) => shot.from <= seconds + 0.01).length - 1;
    if (n === nowShot) return;
    nowShot = n;
    [...shotList.children].forEach((item, i) => item.classList.toggle('is-now', i === n));
  }
  function openBreakdown(reel, trigger) {
    inspected = reel;
    opener = trigger;
    nowShot = -1;
    if (phone.matches) reel.video.pause();
    $('#inspectorClient').textContent = $('.client', reel.article).textContent;
    $('#inspectorTitle').textContent = reel.title;
    $('#inspectorMeta').replaceChildren(...['9:16', lengthOf(reel.length), reel.shots.length + ' cadre'].map((text) => el('span', { textContent: text })));
    shotList.replaceChildren(...reel.shots.map((shot, i) => {
      const strip = makeStrip(reel.article.dataset.strip, reel.length);
      strip.at((shot.from + shot.to) / 2);
      const jump = el('button', { type: 'button' }, strip.box);
      jump.setAttribute('aria-label', 'Pornește de la cadrul ' + (i + 1) + ', ' + clock(shot.from));
      jump.addEventListener('click', () => { closeBreakdown(); jumpTo(reel, shot.from + 0.04); });
      const item = el('li', {}, jump);
      item.style.flexGrow = (shot.to - shot.from).toFixed(2);
      return item;
    }));
    $('#inspectorNotes').replaceChildren($('template', reel.article).content.cloneNode(true));
    $('#inspectorViews').replaceChildren(...[...$('.views', reel.article).childNodes].map((node) => node.cloneNode(true)));
    const link = $('.link', reel.article).cloneNode(true);
    link.className = 'btn';
    $('#inspectorLink').replaceChildren(link);
    sheet.style.transform = '';
    inspector.showModal();
    sheetBody.scrollTop = 0;
    $('#inspectorTitle').focus({ preventScroll: true });
    inspector.scrollTo(0, 0); // older browsers scroll the hidden panel into view, which skips the slide
    trigger.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => inspector.classList.toggle('is-in', inspector.open))); // Esc may have closed it by now
    inspectorShot(reel, reel.video.currentTime);
  }
  function closeBreakdown() {
    if (!inspector.open) return;
    if (!inspector.classList.contains('is-in')) { inspector.close(); return; } // Esc before it has started to slide
    inspector.classList.remove('is-in');
    sheet.style.transform = '';
    // Close once the panel itself has slid away. Buttons inside it have their own short animations.
    Promise.allSettled(sheet.getAnimations().map((move) => move.finished)).then(() => inspector.close());
  }
  // After a tap the button gets the focus back without the white frame, which is there for the keyboard.
  let withKeys = false;
  addEventListener('keydown', () => { withKeys = true; }, true);
  addEventListener('pointerdown', () => { withKeys = false; }, true);
  inspector.addEventListener('close', () => {
    inspector.classList.remove('is-in');
    if (opener) {
      opener.setAttribute('aria-expanded', 'false');
      opener.focus({ preventScroll: true, ...(withKeys ? {} : { focusVisible: false }) });
    }
    inspected = null;
  });
  $$('[data-breakdown]').forEach((trigger) => {
    trigger.hidden = false;
    trigger.addEventListener('click', () => openBreakdown(reels.find((reel) => reel.article.contains(trigger)), trigger));
  });
  $('#sheetClose').addEventListener('click', closeBreakdown);
  inspector.addEventListener('cancel', (event) => { event.preventDefault(); closeBreakdown(); });
  inspector.addEventListener('click', (event) => { if (event.target === inspector) closeBreakdown(); });
  // The page behind stays put: only the panel's own content scrolls.
  const inBody = (event) => event.target.closest && event.target.closest('#sheetBody') && sheetBody.scrollHeight > sheetBody.clientHeight;
  inspector.addEventListener('wheel', (event) => { if (!inBody(event)) event.preventDefault(); }, { passive: false });

  inspector.addEventListener('touchmove', (event) => { if (event.target === inspector) event.preventDefault(); }, { passive: false });

  // Swipe down to dismiss, from the header or from the top of the content.
  let pull = null;
  sheet.addEventListener('touchstart', (event) => {
    if (!phone.matches || event.touches.length > 1) return;
    pull = { y: event.touches[0].clientY, x: event.touches[0].clientX, t: event.timeStamp, dy: 0, top: !inBody(event) || sheetBody.scrollTop <= 0, on: false };
  }, { passive: true });
  sheet.addEventListener('touchmove', (event) => {
    if (!pull) return;
    const dy = event.touches[0].clientY - pull.y;
    const dx = event.touches[0].clientX - pull.x;
    if (!pull.on) {
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (!pull.top || dy <= 0 || Math.abs(dx) > dy) { if (!inBody(event) && event.cancelable) event.preventDefault(); else pull = null; return; }
      pull.on = true;
      sheet.style.transition = 'none';
    }
    if (event.cancelable) event.preventDefault();
    pull.dy = Math.max(0, dy);
    sheet.style.transform = 'translate3d(0,' + pull.dy + 'px,0)';
  }, { passive: false });
  function drop(event) {
    if (!pull) return;
    const { on, dy, t } = pull;
    pull = null;
    if (!on) return;
    sheet.style.transition = '';
    void sheet.offsetHeight;
    const fast = dy / Math.max(1, event.timeStamp - t) > 0.55;
    if (event.type === 'touchend' && (dy > sheet.offsetHeight * 0.28 || (fast && dy > 40))) closeBreakdown();
    else sheet.style.transform = '';
  }
  sheet.addEventListener('touchend', drop);
  sheet.addEventListener('touchcancel', drop);

  /* ================= Services: one row open at a time ================= */
  const rows = $$('.row');
  rows.forEach((item, i) => {
    const title = $('h3', item);
    const panel = $('.row-panel', item);
    const trigger = el('button', { type: 'button', textContent: title.textContent, id: 'service-' + (i + 1) });
    panel.id = 'service-panel-' + (i + 1);
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', trigger.id);
    trigger.setAttribute('aria-controls', panel.id);
    title.replaceChildren(trigger);
    trigger.addEventListener('click', () => openRow(item.classList.contains('is-open') ? -1 : i));
  });
  function openRow(index) {
    rows.forEach((item, i) => {
      item.classList.toggle('is-open', i === index);
      $('button', item).setAttribute('aria-expanded', String(i === index));
    });
  }
  openRow(0);
  $$('.seen a').forEach((link) => link.addEventListener('click', (event) => {
    const reel = reels.find((item) => '#' + item.article.id === link.hash);
    if (!reel || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    jumpTo(reel);
  }));

  /* ================= FAQ: folds like the services =================
     A closing <details> hides its answer at once, so it stays open until the fold has finished. */
  $$('.faq details').forEach((item) => {
    const ask = $('summary', item);
    const panel = el('div', { className: 'row-panel' }, el('div', {}, ...[...item.children].filter((node) => node !== ask)));
    item.append(panel);
    item.classList.toggle('is-open', item.open);
    ask.addEventListener('click', (event) => {
      event.preventDefault();
      const opening = !item.classList.contains('is-open');
      if (opening) { item.open = true; void panel.offsetHeight; }
      item.classList.toggle('is-open', opening);
      if (opening) return;
      Promise.allSettled(panel.getAnimations().map((fold) => fold.finished)).then(() => {
        if (!item.classList.contains('is-open')) item.open = false;
      });
    });
    // Opened by the browser itself, for example when a page search finds the answer
    item.addEventListener('toggle', () => { if (item.open) item.classList.add('is-open'); });
  });

  /* ================= YouTube =================
     The still is swapped for the real player on click. YouTube rejects embeds that have no
     web origin (Error 153), so a page opened straight from disk gets a plain link instead.
     To preview the player locally: python3 -m http.server 8000, then http://localhost:8000 */
  const onWeb = /^https?:$/.test(location.protocol);

  $$('[data-youtube]').forEach((link) => link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (!onWeb) {
      const out = el('a', { className: 'btn', href: link.href, target: '_blank', rel: 'noopener', textContent: 'Vezi pe YouTube' });
      link.replaceWith(el('div', { className: 'offline' }, el('p', { textContent: 'YouTube pornește doar într-o pagină publicată, iar aceasta e deschisă dintr-un folder.' }), out));
      out.focus();
      return;
    }
    const iframe = el('iframe', { title: link.dataset.title, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true });
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    // The last three parameters let the reels and this player pause each other.
    iframe.src = YT + '/embed/' + link.dataset.youtube + '?autoplay=1' + (muted ? '&mute=1' : '') + '&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    iframe.addEventListener('load', () => iframe.contentWindow.postMessage('{"event":"listening","id":1}', YT));
    pauseOthers(iframe);
    ytFrame = iframe;
    link.replaceWith(iframe);
    pauseWhenGone(iframe, { video: { pause: () => tellYouTube('pauseVideo') } });
    iframe.focus();
  }));
  addEventListener('message', (event) => {
    if (!ytFrame || event.origin !== YT || event.source !== ytFrame.contentWindow) return;
    let data;
    try { data = JSON.parse(event.data); } catch (error) { return; }
    const state = data.event === 'onStateChange' ? data.info : data.info && data.info.playerState;
    if (state === 1 && ytFrame.dataset.state !== '1') pauseOthers(ytFrame);
    if (typeof state === 'number') ytFrame.dataset.state = state;
  });

  /* ================= Start ================= */
  soundButton($('.bar > .sound'));
  soundButton($('.bench .sound')).owner = reelPlayer;
  setMuted(false);
  measure();
})();
