(function () {
  var $ = function (i) {
    return document.getElementById(i);
  };
  var ph = $('ph'),
    busy = false,
    first = true,
    mode = 'splash',
    stack = ['home'],
    pos = 0,
    sel = { genre: '', theme: '' },
    cur = null,
    sending = false,
    S = null,
    LOG = [];
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  D.wait = [
    'Please wait a minute before sending another request.',
    'Dobara request bhejne se pehle ek minute intezar karein.',
    'نئی درخواست بھیجنے سے پہلے ایک منٹ انتظار کریں۔',
  ];
  D.rateLimited = [
    'Too many requests from your connection. Please try again in a few minutes.',
    'Aap ki taraf se bohat zyada requests aa gayin. Chand minute baad dobara koshish karein.',
    'آپ کی طرف سے بہت زیادہ درخواستیں آ گئیں۔ چند منٹ بعد دوبارہ کوشش کریں۔',
  ];
  D.privacy = [
    'Your details are stored securely and reviewed only by the Acrux team.',
    'Aap ki details mehfooz rakhi jati hain aur sirf Acrux team dekhti hai.',
    'آپ کی تفصیلات محفوظ رکھی جاتی ہیں اور صرف Acrux ٹیم دیکھتی ہے۔',
  ];
  var UI = {
    'Landing page': ['Landing page', 'Landing page', 'لینڈنگ پیج'],
    'Business website': ['Business website', 'Business website', 'بزنس ویب سائٹ'],
    'Web app / dashboard': ['Web app / dashboard', 'Web app / dashboard', 'ویب ایپ / ڈیش بورڈ'],
    'Mobile app': ['Mobile app', 'Mobile app', 'موبائل ایپ'],
    'Design only': ['Design only', 'Sirf design', 'صرف ڈیزائن'],
    'Login and accounts': ['Login and accounts', 'Login aur accounts', 'لاگ ان اور اکاؤنٹس'],
    'Admin panel': ['Admin panel', 'Admin panel', 'ایڈمن پینل'],
    'Online payments': ['Online payments', 'Online payments', 'آن لائن ادائیگیاں'],
    'Database and backend': [
      'Database and backend',
      'Database aur backend',
      'ڈیٹا بیس اور بیک اینڈ',
    ],
    'Multi-language': ['Multi-language', 'Kai zabanein', 'کئی زبانیں'],
    Flexible: ['Flexible', 'Flexible', 'لچکدار'],
    'Within a month': ['Within a month', 'Ek mahine mein', 'ایک مہینے میں'],
    'Within 2 weeks': ['Within 2 weeks', '2 hafte mein', '2 ہفتوں میں'],
    'Under a week': ['Under a week', 'Ek hafte se kam', 'ایک ہفتے سے کم'],
    Continue: ['Continue', 'Jari rakhein', 'جاری رکھیں'],
    'That works': ['That works', 'Theek hai', 'ٹھیک ہے'],
    'Discuss budget': ['Discuss budget', 'Budget par baat', 'بجٹ پر بات'],
    'Accept offer': ['Accept offer', 'Offer qabool', 'پیشکش قبول'],
    Accept: ['Accept', 'Qabool', 'قبول'],
    'Still too high': ['Still too high', 'Ab bhi zyada hai', 'اب بھی زیادہ ہے'],
    'Can you do better?': ['Can you do better?', 'Kya aur kam hoga?', 'کیا مزید کمی ہو سکتی ہے؟'],
    'Prepare summary': ['Prepare summary', 'Summary banayein', 'خلاصہ بنائیں'],
    WhatsApp: ['WhatsApp', 'WhatsApp', 'واٹس ایپ'],
    Email: ['Email', 'Email', 'ای میل'],
    Project: ['Project', 'Project', 'پروجیکٹ'],
    Features: ['Features', 'Features', 'خصوصیات'],
    Delivery: ['Delivery', 'Delivery', 'ڈیلیوری'],
    Name: ['Name', 'Naam', 'نام'],
    Contact: ['Contact', 'Rabta', 'رابطہ'],
    Budget: ['Budget', 'Budget', 'بجٹ'],
    Reference: ['Reference', 'Reference', 'حوالہ'],
    Attachments: ['Attachments', 'Attachments', 'منسلکات'],
    None: ['None', 'Koi nahi', 'کوئی نہیں'],
    'No extras': ['No extras', 'Koi extra nahi', 'کوئی اضافی نہیں'],
    file: ['file', 'file', 'فائل'],
    files: ['files', 'files', 'فائلیں'],
    Confirm: ['Confirm', 'Tasdeeq', 'تصدیق'],
    Edit: ['Edit', 'Tabdeeli', 'ترمیم'],
    'Sending…': ['Sending…', 'Bhej rahe hain…', 'بھیجا جا رہا ہے…'],
    'Try again': ['Try again', 'Dobara koshish', 'دوبارہ کوشش'],
    'Sent to our team': ['Sent to our team', 'Team ko bhej diya gaya', 'ٹیم کو بھیج دیا گیا'],
    'New request': ['New request', 'Nayi request', 'نئی درخواست'],
    'View Templates': ['View Templates', 'Templates dekhein', 'ٹیمپلیٹس دیکھیں'],
    'Our Work': ['Our Work', 'Hamara kaam', 'ہمارا کام'],
  };
  function U(s) {
    var e = UI[s];
    return e ? e[L()] : s;
  }
  var RMW = [
    'hai',
    'hain',
    'kya',
    'mujhe',
    'mujhay',
    'chahiye',
    'banwana',
    'banwani',
    'banao',
    'karna',
    'karo',
    'kare',
    'aap',
    'ap',
    'tum',
    'ko',
    'ka',
    'ke',
    'nahi',
    'nai',
    'nhi',
    'han',
    'hn',
    'haan',
    'yaar',
    'bhai',
    'mera',
    'meri',
    'mere',
    'kaise',
    'kar',
    'sakte',
    'sakta',
    'bata',
    'batao',
    'acha',
    'theek',
    'thik',
    'shukriya',
    'mein',
    'wala',
    'wali',
    'kitna',
    'kitne',
    'kitni',
    'kab',
    'salam',
    'assalam',
    'aoa',
    'paisa',
    'paise',
    'hazar',
    'hazaar',
    'din',
    'hafte',
    'hafta',
    'jaldi',
    'abhi',
    'zyada',
    'ziada',
    'kam',
    'bohat',
    'bahut',
    'lagega',
    'banega',
    'chahta',
    'chahti',
    'chahte',
    'humein',
    'hamein',
    'aik',
    'koi',
    'phir',
    'lekin',
    'magar',
    'aur',
    'liye',
    'lye',
  ];
  var RX = {
    landing: /landing|one.?page|single.?page/,
    webapp: /web.?app|dashboard|portal|\bcrm\b|\berp\b|management system/,
    app: /\b(app|apps|android|ios|iphone|mobile|application)\b|ایپ/,
    site: /web.?site|\bsite\b|e-?commerce|online (store|shop)|\bstore\b|portfolio|blog|ویب سائٹ|ویبسائٹ/,
    design: /design|\bui\b|\bux\b|figma|mockup|logo|ڈیزائن/,
    login: /log.?in|sign.?(in|up)|account|auth|registration|لاگ ان/,
    admin: /admin/,
    pay: /payment|checkout|stripe|jazz.?cash|easy.?paisa|ادائیگی/,
    db: /database|back.?end|server|\bapi\b|ڈیٹا بیس/,
    lang: /multi.?lang|bilingual|multiple languages|urdu (and|\+|&) english/,
    rush: /urgent|asap|immediate|jaldi|today|tomorrow|aaj|this week|few days|فوری|جلدی|under a week|within a week|1 week|one week|ek hafta|aik hafta/,
    two: /2 weeks|two weeks|14 days|do hafte|دو ہفتے|fortnight/,
    month: /month|mahina|mahine|30 days|مہینہ|مہینے/,
    flex: /flexible|no rush|no hurry|any ?time|not urgent|araam|آرام/,
    oos: /write (me )?(a |an )?(code|script|essay|poem|story)|python|javascript|solve|equation|\bmath|calculate|generate (an )?image|\bdraw\b|translate|recipe|weather|joke|capital of/,
    human:
      /owner|human|real person|call me|phone call|talk to (someone|a person)|baat karni|baat karwa|malik|مالک/,
    who: /who are you|what are you|tum kon|aap kon|کون ہو|کون ہیں/,
    supp: /support|maintenance|after (delivery|launch)|\bbugs?\b|warranty|guarantee|سپورٹ/,
    payf: /advance|installment|how (do|can|to) (i |we )?pay|payment (terms|plan|kaise|method)|kaise pay|bank transfer|ایڈوانس|قسط/,
    host: /hosting|domain|ہوسٹنگ|ڈومین/,
    rev: /revision|changes later|modify|ترمیم/,
    eta: /how long|how fast|timeline|turnaround|kitne din|kitna time|kab tak mil|kitni der|کتنے دن|کتنا وقت/,
    tpl: /template|sample|example|demo|your work|our work|previous work|past work|aap ka kaam|apka kaam/,
    price:
      /price|pricing|\brates?\b|cost|how much|kitn[aei]|qeemat|qimat|charges|fees|قیمت|ریٹ|کتنا|کتنی/,
    bargain:
      /discount|reduce|lower|cheaper|cheap|too (much|high|expensive)|expensive|costly|bargain|negotiat|\bless\b|kam kar|kam ho|kam kijiye|sasta|mehng|mahng|zyada hai|ziada hai|کم کر|مہنگ|ڈسکاؤنٹ|رعایت|سستا|afford|can'?t pay|cannot pay|\bmax(imum)?\b|highest|only (have|got)|\bsirf\b|bas itna|budget nahi|paise nahi|بس اتنا/,
    accept:
      /^(yes|yeah|yep|ok|okay|fine|deal|agree|agreed|sure|accept|sounds good|that works|works|done|theek|thik|haan|han|ji|منظور|ٹھیک|ہاں|جی)(?![a-z])/,
    none: /^(no|none|nothing|nope|skip|nahi|nahin|nai|bas|نہیں|کچھ نہیں)(?![a-z])/,
    no: /^(no|nope|nahi|nahin|نہیں)(?![a-z])/,
    wa: /whats.?app|\bwa\b|واٹس|وٹس/,
    em: /e-?mail|\bmail\b|ای میل|ایمیل|میل/,
    yesno: /^(yes|no|ok|okay|hi|hello|hey|salam)(?![a-z])/,
    greet:
      /^(hi|hello|hey|salam|salaam|assalam|aoa|good (morning|afternoon|evening)|السلام|سلام|ہیلو)/,
  };

  function reset() {
    try {
      window.ACX && window.ACX.clear();
    } catch (e) {}
    S = {
      lang: S ? S.lang : 'en',
      step: 'type',
      type: null,
      addons: [],
      addonsDone: false,
      dl: null,
      quote: 0,
      offer: 0,
      round: 0,
      price: 0,
      quoted: false,
      open: false,
      name: '',
      contact: '',
      cm: '',
      said: 0,
      ref: '',
      done: false,
    };
    LOG = [];
  }
  reset();
  function L() {
    return { en: 0, rm: 1, ur: 2 }[S.lang];
  }
  function T(k, a) {
    return D[k][L()].replace('{0}', a == null ? '' : a);
  }
  function fmt(n) {
    return (
      'Rs ' +
      Math.round(n)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    );
  }
  function rnd(x) {
    return Math.round(x / 500) * 500;
  }
  function logMsg(role, text) {
    if (LOG.length < 100 && text) LOG.push({ role: role, text: String(text).slice(0, 500) });
  }
  function detect(t) {
    if (/[\u0600-\u06FF]/.test(t)) return 'ur';
    var w =
        t
          .toLowerCase()
          .replace(/\S+@\S+/g, ' ')
          .match(/[a-z]+/g) || [],
      n = 0;
    w.forEach(function (x) {
      if (RMW.indexOf(x) > -1) n++;
    });
    if (n > 0) return 'rm';
    if (w.length <= 2) return S.lang;
    return 'en';
  }
  function extract(l) {
    l = l.replace(
      /mobile[\s-]*(friendly|responsive|first|optimi[sz]ed|view|version|compatible)/g,
      'responsive',
    );
    var r = { type: null, addons: [], dl: null };
    if (RX.landing.test(l)) r.type = 'landing';
    else if (RX.webapp.test(l)) r.type = 'webapp';
    else if (
      RX.app.test(l) &&
      !(
        /web.?site|ویب سائٹ|ویبسائٹ/.test(l) &&
        !/\b(app|apps|android|ios|iphone|application)\b|ایپ/.test(l)
      )
    )
      r.type = 'app';
    else if (RX.site.test(l)) r.type = 'site';
    else if (RX.design.test(l)) r.type = 'design';
    ['login', 'admin', 'pay', 'db', 'lang'].forEach(function (k) {
      if (RX[k].test(l)) r.addons.push(k);
    });
    if (RX.rush.test(l)) r.dl = 'rush';
    else if (RX.two.test(l)) r.dl = 'two';
    else if (RX.month.test(l)) r.dl = 'month';
    else if (RX.flex.test(l)) r.dl = 'flex';
    return r;
  }
  function parseAmount(s) {
    s = s.replace(/,/g, '');
    var rx = /(\d+(?:\.\d+)?)\s*(k|thousand|hazaar|hazar|lakh|lacs|lac|million|m)?\b/g,
      m,
      f = {
        k: 1e3,
        thousand: 1e3,
        hazar: 1e3,
        hazaar: 1e3,
        lakh: 1e5,
        lac: 1e5,
        lacs: 1e5,
        m: 1e6,
        million: 1e6,
      },
      cur = /\b(rs|pkr|rupees?|rupay[ea]?|budget)\b/.test(s);
    while ((m = rx.exec(s))) {
      var n = parseFloat(m[1]),
        u = m[2];
      if (u) n *= f[u];
      else {
        if (n < 1000) continue;
        if (n >= 1990 && n <= 2100 && !cur) continue;
      }
      if (n >= 500 && n <= 5e6) return n;
    }
    return null;
  }
  var NSTOP =
    /\b(want|need|needs|looking|build|make|create|website|web|site|app|apps|price|prices|pricing|cost|how|what|why|when|much|budget|discount|chahiye|banwana|banwani|banao|kitna|kitne|kya|kab|hai|hain|nahi|please|can|could|do|you|your|aap|ap|mujhe|mujhay|help|hi|hello|hey|salam|ok|okay|yes|no|thanks|thank|shukriya)\b/i;
  function cleanName(t) {
    var n = t
      .replace(/^(my name is|i am|i'm|im|this is|mera naam|mera name|naam|name)\s+/i, '')
      .replace(/\s+(hai|hoon|hun)$/i, '')
      .trim();
    if (
      !n ||
      n.length > 40 ||
      /[\d@?!:;\/\\()<>]/.test(n) ||
      n.split(/\s+/).length > 4 ||
      NSTOP.test(n)
    )
      return '';
    return n.replace(/\b[a-z]/g, function (c) {
      return c.toUpperCase();
    });
  }
  function validEmail(e) {
    return (
      e.length <= 100 &&
      /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/.test(e) &&
      e.indexOf('..') < 0 &&
      e.charAt(0) !== '.' &&
      e.indexOf('.@') < 0
    );
  }
  function pickEmail(t) {
    var m = t.match(/[^\s@,;()<>]+@[^\s@,;()<>]+/);
    if (!m) return '';
    var e = m[0].replace(/\.+$/, '');
    return validEmail(e) ? e : '';
  }
  var CC = [
    { n: 'Pakistan', c: '92', f: [3, 7], s: /^3/, len: [10, 10], e: '300-1234567' },
    { n: 'India', c: '91', f: [5, 5], s: /^[6-9]/, len: [10, 10], e: '98765-43210' },
    { n: 'United Arab Emirates', c: '971', f: [2, 3, 4], s: /^5/, len: [9, 9], e: '50-123-4567' },
    { n: 'Saudi Arabia', c: '966', f: [2, 3, 4], s: /^5/, len: [9, 9], e: '50-123-4567' },
    { n: 'United Kingdom', c: '44', f: [4, 6], s: /^7/, len: [10, 10], e: '7400-123456' },
    {
      n: 'United States / Canada',
      c: '1',
      f: [3, 3, 4],
      s: /^[2-9]/,
      len: [10, 10],
      e: '555-123-4567',
    },
    { n: 'Qatar', c: '974', f: [4, 4], s: /^[3-7]/, len: [8, 8], e: '3123-4567' },
    { n: 'Oman', c: '968', f: [4, 4], s: /^[79]/, len: [8, 8], e: '9123-4567' },
    { n: 'Kuwait', c: '965', f: [4, 4], s: /^[569]/, len: [8, 8], e: '5123-4567' },
    { n: 'Bahrain', c: '973', f: [4, 4], s: /^[36]/, len: [8, 8], e: '3123-4567' },
    { n: 'Bangladesh', c: '880', f: [4, 6], s: /^1/, len: [10, 10], e: '1712-345678' },
    { n: 'Turkey', c: '90', f: [3, 3, 4], s: /^5/, len: [10, 10], e: '532-123-4567' },
    { n: 'Australia', c: '61', f: [3, 3, 3], s: /^4/, len: [9, 9], e: '412-345-678' },
    { n: 'Other country', c: '', f: [], s: null, len: [8, 15], e: 'Full number with country code' },
  ];
  function fmtNum(d, f) {
    var o = [],
      i = 0;
    f.forEach(function (g) {
      if (d.length > i) {
        o.push(d.substr(i, g));
        i += g;
      }
    });
    if (d.length > i) o.push(d.substr(i));
    return o.join('-');
  }
  function addForm() {
    var old = document.querySelector('#msgs .pform');
    if (old) old.remove();
    var c = document.createElement('div');
    c.className = 'bub ba pform';
    var row = document.createElement('div');
    row.className = 'prow';
    var sl = document.createElement('select');
    sl.className = 'csel';
    sl.setAttribute('aria-label', 'Country code');
    CC.forEach(function (x, i) {
      var o = document.createElement('option');
      o.value = i;
      o.textContent = (x.c ? '+' + x.c + ' · ' : '') + x.n;
      sl.appendChild(o);
    });
    var inp = document.createElement('input');
    inp.className = 'pin';
    inp.type = 'tel';
    inp.setAttribute('inputmode', 'numeric');
    inp.setAttribute('autocomplete', 'tel-national');
    inp.setAttribute('aria-label', 'WhatsApp number');
    var err = document.createElement('div');
    err.className = 'perr';
    err.setAttribute('role', 'alert');
    var go2 = document.createElement('button');
    go2.className = 'cb p';
    go2.textContent = U('Continue');
    function cur() {
      return CC[+sl.value];
    }
    function format() {
      var x = cur(),
        d = inp.value.replace(/\D/g, '');
      if (x.c) {
        if (d.charAt(0) === '0') d = d.slice(1);
        if (d.indexOf(x.c) === 0 && d.length > x.len[1]) d = d.slice(x.c.length);
      }
      d = d.slice(0, x.len[1]);
      inp.value = x.f.length ? fmtNum(d, x.f) : d;
      return d;
    }
    function submit() {
      if (busy) return;
      var x = cur(),
        d = format();
      if (!(d.length >= x.len[0] && d.length <= x.len[1] && (!x.s || x.s.test(d)))) {
        err.textContent = T('badPhone', x.n);
        try {
          inp.focus();
        } catch (e) {}
        return;
      }
      S.cm = 'wa';
      S.contact = '+' + (x.c ? x.c + ' ' : '') + inp.value;
      c.remove();
      $('msgs').appendChild(mk('bu', S.contact));
      logMsg('user', S.contact);
      toBottom(true);
      busy = true;
      setTimeout(advance, 180);
    }
    sl.onchange = function () {
      inp.placeholder = cur().e;
      format();
      err.textContent = '';
    };
    inp.oninput = function () {
      format();
      err.textContent = '';
    };
    inp.onkeydown = function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    };
    go2.onclick = submit;
    row.appendChild(sl);
    row.appendChild(inp);
    c.appendChild(row);
    c.appendChild(err);
    c.appendChild(go2);
    $('msgs').appendChild(c);
    inp.placeholder = cur().e;
    try {
      inp.focus({ preventScroll: true });
    } catch (e) {}
  }
  function setType(k) {
    S.type = k;
    S.addons = [];
    S.addonsDone = k === 'design';
    requote();
  }
  function requote() {
    S.price = 0;
    S.quote = 0;
    S.offer = 0;
    S.round = 0;
    S.quoted = false;
    S.open = false;
  }
  function calc() {
    var p = CFG.types[S.type].base;
    if (S.type !== 'design')
      S.addons.forEach(function (a) {
        p += CFG.addons[a].price;
      });
    return rnd(p * CFG.dl[S.dl].mult);
  }
  function nextStep() {
    if (!S.type) return 'type';
    if (S.type !== 'design' && !S.addonsDone) return 'addons';
    if (!S.dl) return 'deadline';
    if (!S.price) return 'quote';
    if (!S.name) return 'name';
    if (!S.contact) return S.cm ? 'contact' : 'cmethod';
    return 'confirm';
  }
  function typeChips() {
    return Object.keys(CFG.types).map(function (k) {
      return { l: U(CFG.types[k].label), c: 'type:' + k };
    });
  }
  function addonChips() {
    return Object.keys(CFG.addons)
      .map(function (k) {
        return { l: U(CFG.addons[k].label), c: 'addon:' + k, on: S.addons.indexOf(k) > -1 };
      })
      .concat([{ l: U('Continue'), c: 'addonsDone', k: 1 }]);
  }
  function dlChips() {
    return Object.keys(CFG.dl).map(function (k) {
      return { l: U(CFG.dl[k].label), c: 'dl:' + k };
    });
  }
  function editChips() {
    var a = [{ l: U('Project'), c: 'e:type' }];
    if (S.type !== 'design') a.push({ l: U('Features'), c: 'e:addons' });
    return a.concat([
      { l: U('Delivery'), c: 'e:dl' },
      { l: U('Name'), c: 'e:name' },
      { l: U('Contact'), c: 'e:contact' },
    ]);
  }
  function prompt(step) {
    S.step = step;
    if (step === 'type') return [{ t: T('askType'), chips: typeChips() }];
    if (step === 'addons')
      return [{ t: T('askAddons', CFG.types[S.type].label), chips: addonChips() }];
    if (step === 'deadline') return [{ t: T('askDl'), chips: dlChips() }];
    if (step === 'quote') {
      var ch = [
        { l: U('That works'), c: 'accept' },
        { l: U('Discuss budget'), c: 'bargain' },
      ];
      if (!S.quoted) {
        S.quote = S.offer = calc();
        S.quoted = true;
        S.round = 0;
        var q = T('quote', fmt(S.quote));
        if (S.dl === 'rush') q += ' ' + T('rush');
        return [{ t: q }, { t: T('quoteAsk'), chips: ch }];
      }
      return [{ t: T('offerNow', fmt(S.offer)), chips: ch }];
    }
    if (step === 'name') return [{ t: T('askName') }];
    if (step === 'cmethod')
      return [
        {
          t: T('askMethod', S.name),
          chips: [
            { l: U('WhatsApp'), c: 'cm:wa' },
            { l: U('Email'), c: 'cm:email' },
          ],
        },
      ];
    if (step === 'contact')
      return S.cm === 'wa' ? [{ t: T('askWa'), form: true }] : [{ t: T('askEmail') }];
    return [{ t: T('summary') }, { card: true }];
  }
  function advance() {
    return say(prompt(nextStep()));
  }
  function accept() {
    S.price = S.offer;
    var n = nextStep();
    if (n === 'name') {
      S.step = 'name';
      return say([{ t: S.open ? T('acceptOpen', fmt(S.price)) : T('accepted', fmt(S.price)) }]);
    }
    return say([{ t: T('ackPrice', fmt(S.price)) }].concat(prompt(n)));
  }
  function bargain(a) {
    if (a != null) S.said = a;
    if (S.round >= 4)
      return say([{ t: T('r5'), chips: [{ l: U('Prepare summary'), c: 'accept' }] }]);
    var r = S.round;
    if (r >= 3) {
      S.round = 4;
      S.open = true;
      return say([{ t: T('r4'), chips: [{ l: U('Prepare summary'), c: 'accept' }] }]);
    }
    if (a != null && a < S.quote * 0.6 && r < 2) r = 2;
    var allowed = Math.ceil((S.quote * CFG.tiers[r]) / 500) * 500;
    if (a != null && a >= allowed) {
      S.offer = Math.min(a, S.offer);
      return accept();
    }
    S.offer = allowed;
    S.round = r + 1;
    var last = S.round >= 3;
    return say([
      {
        t: T('r' + S.round, fmt(allowed)),
        chips: [
          { l: last ? U('Accept offer') : U('Accept') + ' ' + fmt(allowed), c: 'accept' },
          { l: U(last ? 'Still too high' : 'Can you do better?'), c: 'bargain' },
        ],
      },
    ]);
  }
  function faqKey(l) {
    if (RX.oos.test(l)) return 'oos';
    if (RX.human.test(l)) return 'human';
    if (RX.who.test(l)) return 'who';
    if (RX.supp.test(l)) return 'supp';
    if (RX.payf.test(l)) return 'payf';
    if (RX.host.test(l)) return 'host';
    if (RX.rev.test(l)) return 'rev';
    if (RX.eta.test(l)) return 'eta';
    return '';
  }
  function onText(t) {
    try {
      return onText0(t);
    } catch (e) {
      busy = false;
      upd();
      try {
        say([{ t: T('unk') }]);
      } catch (_) {}
    }
  }
  function onText0(t) {
    if (S.done) return say([{ t: T('done'), chips: [{ l: U('New request'), c: 'new' }] }]);
    var low = t.toLowerCase(),
      st = S.step;
    if (st !== 'name' && st !== 'contact') S.lang = detect(t);
    if (st === 'name' && !/\?/.test(t) && !RX.yesno.test(low)) {
      var nm = cleanName(t);
      if (nm) {
        S.name = nm;
        return advance();
      }
    }
    if (st === 'cmethod' || st === 'contact') {
      var em = pickEmail(t);
      if (em) {
        S.cm = 'email';
        S.contact = em;
        return advance();
      }
      var wa = RX.wa.test(low),
        ml = RX.em.test(low);
      if (wa && !ml) {
        S.cm = 'wa';
        S.contact = '';
        return advance();
      }
      if (ml && !wa) {
        S.cm = 'email';
        S.contact = '';
        return advance();
      }
      if (t.indexOf('@') > -1) {
        S.cm = 'email';
        S.step = 'contact';
        return say([{ t: T('badEmail') }]);
      }
      if (st === 'cmethod' && t.replace(/\D/g, '').length >= 7) {
        S.cm = 'wa';
        S.step = 'contact';
        return say([{ t: T('useForm'), form: true }]);
      }
      if (st === 'contact' && !/\?/.test(t)) {
        if (S.cm === 'email') return say([{ t: T('badEmail') }]);
        return say([{ t: T('useForm'), form: true }]);
      }
    }
    if (st === 'quote' && S.quoted && !S.price) {
      var neg = RX.bargain.test(low),
        am = parseAmount(low);
      if (!neg && am == null && RX.accept.test(low)) return accept();
      if (!neg && am == null && RX.no.test(low)) return bargain(null);
      if (neg || am != null) return bargain(am);
    }
    var ex = extract(low),
      ch = false;
    if (!ex.type && RX.tpl.test(low))
      return say([
        {
          t: T('tplHelp'),
          chips: [
            { l: U('View Templates'), c: 'tpl' },
            { l: U('Our Work'), c: 'work' },
          ],
        },
      ]);
    if (ex.type) {
      if (ex.type !== S.type) setType(ex.type);
      ch = true;
    }
    if (S.type && S.type !== 'design') {
      ex.addons.forEach(function (a) {
        if (S.addons.indexOf(a) < 0) {
          S.addons.push(a);
          ch = true;
          requote();
        }
      });
      if (ex.addons.length && st === 'addons') S.addonsDone = true;
    }
    if (S.type && ex.dl && ex.dl !== S.dl) {
      S.dl = ex.dl;
      requote();
      ch = true;
    }
    if (st === 'addons' && !S.addonsDone && RX.none.test(low)) {
      S.addonsDone = true;
      requote();
      ch = true;
    }
    var fq = faqKey(low),
      parts = [];
    if (!fq && !ch && RX.price.test(low) && S.type && !S.quoted) fq = 'priceHow';
    if (fq) parts.push({ t: T(fq) });
    else if (!ch) {
      if (!S.type && RX.greet.test(low)) {
        S.step = 'type';
        return say([{ t: T('welcome'), chips: typeChips() }]);
      }
      if (!S.type && RX.price.test(low)) {
        S.step = 'type';
        return say([{ t: T('priceGen'), chips: typeChips() }]);
      }
      if (st === 'quote' && S.quoted && !S.price)
        return say([
          {
            t: T('unkQuote'),
            chips:
              S.round >= 4
                ? [{ l: U('Prepare summary'), c: 'accept' }]
                : [
                    { l: U('That works'), c: 'accept' },
                    { l: U('Discuss budget'), c: 'bargain' },
                  ],
          },
        ]);
      parts.push({ t: T('unk') });
    }
    return say(parts.concat(prompt(nextStep())));
  }
  function act(c) {
    try {
      return act0(c);
    } catch (e) {
      busy = false;
      upd();
    }
  }
  function act0(c) {
    var p = c.split(':'),
      k = p[0],
      v = p[1];
    if (k === 'type') {
      setType(v);
      return advance();
    }
    if (k === 'addonsDone') {
      S.addonsDone = true;
      requote();
      return advance();
    }
    if (k === 'dl') {
      S.dl = v;
      requote();
      return advance();
    }
    if (k === 'cm') {
      S.cm = v;
      S.contact = '';
      return advance();
    }
    if (k === 'e') {
      if (v === 'type') {
        S.type = null;
        S.addons = [];
        S.addonsDone = false;
        requote();
      }
      if (v === 'addons') {
        S.addonsDone = false;
        requote();
      }
      if (v === 'dl') {
        S.dl = null;
        requote();
      }
      if (v === 'name') S.name = '';
      if (v === 'contact') {
        S.contact = '';
        S.cm = '';
      }
      return advance();
    }
    if (c === 'accept') return accept();
    if (c === 'bargain') return bargain(null);
    if (c === 'tpl') {
      busy = false;
      upd();
      return go('genres');
    }
    if (c === 'work') {
      busy = false;
      upd();
      return go('work');
    }
    if (c === 'new') {
      reset();
      return say(prompt('type'));
    }
    busy = false;
    upd();
  }

  function SEND() {
    var fd = new FormData();
    fd.append(
      'payload',
      JSON.stringify({
        type: S.type,
        addons: S.type === 'design' ? [] : S.addons,
        dl: S.dl,
        price: S.price,
        open: S.open,
        said: S.said || 0,
        name: S.name,
        cm: S.cm,
        contact: S.contact,
        ref: S.ref || '',
        lang: S.lang,
        messages: LOG.slice(0, 100),
        hp: ($('hp') || {}).value || '',
      }),
    );
    (window.ACX ? window.ACX.files() : []).forEach(function (f) {
      fd.append('files', f, f.name);
    });
    var ctl = window.AbortController ? new AbortController() : null,
      tm = ctl
        ? setTimeout(function () {
            ctl.abort();
          }, 60000)
        : 0;
    return fetch(FN_URL, { method: 'POST', body: fd, signal: ctl ? ctl.signal : undefined }).then(
      function (r) {
        return r
          .json()
          .catch(function () {
            return { ok: false };
          })
          .then(function (j) {
            clearTimeout(tm);
            if (!r.ok || !j || !j.ok) {
              var e = new Error('send failed');
              e.code = j && j.error;
              throw e;
            }
            return j;
          });
      },
      function (e) {
        clearTimeout(tm);
        throw e;
      },
    );
  }

  function mk(c, t) {
    var d = document.createElement('div');
    d.className = 'bub ' + c;
    d.setAttribute('dir', 'auto');
    d.textContent = t;
    return d;
  }
  function toBottom(i) {
    var m = $('msgs');
    if (m.scrollTo) m.scrollTo({ top: m.scrollHeight, behavior: i || RM ? 'auto' : 'smooth' });
    else m.scrollTop = m.scrollHeight;
  }
  function removeChips() {
    var c = $('chips');
    if (c) c.remove();
  }
  function leaveEmpty() {
    $('msgs').classList.remove('empty');
    if (first) {
      first = false;
      logo('chatTop');
    }
    stopHints();
    $('hint').hidden = true;
  }
  var HINTS = [
      { black: 'n', blue: ' app' },
      { black: '', blue: ' website' },
      { black: '', blue: ' landing page' },
      { black: '', blue: ' custom dashboard' },
    ],
    hi = 0,
    hk = 0,
    hd = false,
    hT1 = 0;
  function hintPaint() {
    var h = HINTS[hi],
      b = h.black + h.blue,
      cut = Math.max(0, Math.min(hk, b.length));
    var left = b.slice(0, cut),
      blackShown = left.slice(0, h.black.length),
      blueShown = left.slice(h.black.length);
    $('hint-black').textContent = blackShown;
    $('hint-blue').textContent = blueShown;
    var visible = !$('inp').value.length && first && !S.ref;
    $('hint').hidden = !visible;
  }
  function stopHints() {
    clearTimeout(hT1);
    hT1 = 0;
    var h = $('hint');
    if (h) h.hidden = !!$('inp').value || !first || !!S.ref;
    $('inp').placeholder = '';
  }
  function hintTick() {
    hT1 = 0;
    if (!first || S.ref || $('inp').value.length) {
      stopHints();
      return;
    }
    var h = HINTS[hi],
      total = h.black.length + h.blue.length;
    if (!hd) {
      hk++;
      hintPaint();
      if (hk >= total) {
        hd = true;
        hT1 = setTimeout(hintTick, 1550);
      } else hT1 = setTimeout(hintTick, 58);
    } else {
      hk--;
      hintPaint();
      if (hk <= 0) {
        hd = false;
        hi = (hi + 1) % HINTS.length;
        hT1 = setTimeout(hintTick, 260);
      } else hT1 = setTimeout(hintTick, 25);
    }
  }
  function startHints() {
    stopHints();
    if (!first || S.ref || $('inp').value.length) return;
    hi = 0;
    hk = 0;
    hd = false;
    hintPaint();
    hintTick();
  }
  function startEmpty() {
    startHints();
  }
  function addChips(list) {
    removeChips();
    var w = document.createElement('div');
    w.className = 'chips';
    w.id = 'chips';
    list.forEach(function (o) {
      var b = document.createElement('button');
      b.className = 'chip' + (o.on ? ' on' : '') + (o.k ? ' k' : '');
      b.textContent = o.l;
      b.onclick = function () {
        if (busy) return;
        if (o.c.indexOf('addon:') === 0) {
          var key = o.c.slice(6),
            i = S.addons.indexOf(key);
          if (i < 0) S.addons.push(key);
          else S.addons.splice(i, 1);
          b.classList.toggle('on');
          requote();
          return;
        }
        removeChips();
        leaveEmpty();
        var label =
          o.c === 'addonsDone'
            ? S.addons.length
              ? S.addons
                  .map(function (a) {
                    return U(CFG.addons[a].label);
                  })
                  .join(', ')
              : U('No extras')
            : o.l;
        $('msgs').appendChild(mk('bu', label));
        logMsg('user', label);
        toBottom(true);
        busy = true;
        setTimeout(function () {
          act(o.c);
        }, 180);
      };
      w.appendChild(b);
    });
    $('msgs').appendChild(w);
  }
  function addCard() {
    Array.prototype.forEach.call(document.querySelectorAll('#msgs .cbtn'), function (x) {
      x.remove();
    });
    var c = document.createElement('div');
    c.className = 'bub ba card';
    var rows = [[U('Project'), U(CFG.types[S.type].label)]];
    if (S.type !== 'design')
      rows.push([
        U('Features'),
        S.addons.length
          ? S.addons
              .map(function (a) {
                return U(CFG.addons[a].label);
              })
              .join(', ')
          : U('None'),
      ]);
    rows.push([U('Delivery'), U(CFG.dl[S.dl].label)], [U('Budget'), fmt(S.price)]);
    if (S.ref) rows.push([U('Reference'), S.ref]);
    var nf = window.ACX ? window.ACX.count() : 0;
    if (nf) rows.push([U('Attachments'), nf + ' ' + U(nf > 1 ? 'files' : 'file')]);
    rows.push([U('Name'), S.name], [U(S.cm === 'wa' ? 'WhatsApp' : 'Email'), S.contact]);
    rows.forEach(function (r) {
      var d = document.createElement('div');
      d.className = 'row';
      var a = document.createElement('span');
      a.textContent = r[0];
      var b = document.createElement('span');
      b.textContent = r[1];
      d.appendChild(a);
      d.appendChild(b);
      c.appendChild(d);
    });
    var pvx = document.createElement('div');
    pvx.className = 'priv';
    pvx.setAttribute('dir', 'auto');
    pvx.textContent = T('privacy');
    c.appendChild(pvx);
    var bt = document.createElement('div');
    bt.className = 'cbtn';
    var ok = document.createElement('button');
    ok.className = 'cb p';
    ok.textContent = U('Confirm');
    var ed = document.createElement('button');
    ed.className = 'cb o';
    ed.textContent = U('Edit');
    ok.onclick = function () {
      if (sending || busy) return;
      var lastT = 0;
      try {
        lastT = +localStorage.getItem('acrux_last') || 0;
      } catch (e) {}
      if (Date.now() - lastT < 60000) {
        say([{ t: T('wait') }]);
        return;
      }
      sending = true;
      ok.textContent = U('Sending…');
      SEND()
        .then(function () {
          sending = false;
          S.done = true;
          try {
            localStorage.setItem('acrux_last', String(Date.now()));
          } catch (e) {}
          bt.innerHTML = '';
          var s = document.createElement('div');
          s.className = 'sent';
          s.textContent = U('Sent to our team');
          bt.appendChild(s);
          say([{ t: T('sent', S.name), chips: [{ l: U('New request'), c: 'new' }] }]);
        })
        .catch(function (e) {
          sending = false;
          ok.textContent = U('Try again');
          say([{ t: T(e && e.code === 'rate_limited' ? 'rateLimited' : 'sendFail') }]);
        });
    };
    ed.onclick = function () {
      if (sending || busy) return;
      bt.remove();
      $('msgs').appendChild(mk('bu', U('Edit')));
      logMsg('user', U('Edit'));
      toBottom(true);
      busy = true;
      setTimeout(function () {
        say([{ t: T('editAsk'), chips: editChips() }]);
      }, 180);
    };
    bt.appendChild(ok);
    bt.appendChild(ed);
    c.appendChild(bt);
    $('msgs').appendChild(c);
  }
  function say(parts) {
    busy = true;
    upd();
    var i = 0;
    (function step() {
      if (i >= parts.length) {
        busy = false;
        upd();
        return;
      }
      var p = parts[i++],
        len = p.t ? p.t.length : 10;
      var d = document.createElement('div');
      d.className = 'bub ba dots';
      d.setAttribute('aria-label', 'Typing');
      d.innerHTML = '<i></i><i></i><i></i>';
      $('msgs').appendChild(d);
      toBottom();
      setTimeout(
        function () {
          d.remove();
          try {
            if (p.t) {
              $('msgs').appendChild(mk('ba', p.t));
              logMsg('assistant', p.t);
            }
            if (p.card) addCard();
            if (p.form) addForm();
            if (p.chips) addChips(p.chips);
          } catch (e) {}
          toBottom();
          step();
        },
        RM ? 0 : Math.min(650, 280 + len * 3),
      );
    })();
  }
  function grow() {
    var a = $('inp');
    a.style.height = '34px';
    a.style.height = Math.min(a.scrollHeight, 84) + 'px';
  }
  function upd() {
    $('send').classList.toggle('full', $('inp').value.trim().length > 0 && !busy);
  }
  $('inp').oninput = function () {
    if (this.value.length) {
      clearTimeout(hT1);
      $('hint').hidden = true;
    } else if (first && !S.ref) {
      startHints();
    }
    grow();
    upd();
  };
  $('inp').onfocus = function () {
    setTimeout(function () {
      toBottom(true);
    }, 300);
  };
  $('inp').onkeydown = function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };
  $('send').onclick = send;
  function send() {
    var txt = $('inp').value.trim();
    if (busy || !txt) return;
    busy = true;
    var att = window.ACX ? window.ACX.take() : [];
    logMsg('user', txt);
    var ib = $('pill').getBoundingClientRect();
    $('inp').value = '';
    grow();
    upd();
    removeChips();
    leaveEmpty();
    var b = mk('bu', txt);
    b.style.visibility = 'hidden';
    b.style.animation = 'none';
    var ab = window.ACX && att.length ? window.ACX.block(att) : null;
    if (ab) $('msgs').appendChild(ab);
    $('msgs').appendChild(b);
    toBottom(true);
    void ph.offsetWidth;
    var pr = ph.getBoundingClientRect(),
      r = b.getBoundingClientRect();
    var g = mk('bu ghost', txt);
    g.style.cssText =
      'left:' + (r.left - pr.left) + 'px;top:' + (r.top - pr.top) + 'px;width:' + r.width + 'px';
    ph.appendChild(g);
    var dx = ib.left - r.left + 12,
      dy = ib.top - r.top + (ib.height - r.height) / 2;
    var an = g.animate(
      [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.92)', opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: 'none', opacity: 1, offset: 1 },
      ],
      { duration: RM ? 1 : 650, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' },
    );
    an.onfinish = function () {
      b.style.visibility = 'visible';
      g.remove();
      setTimeout(function () {
        onText(txt);
      }, 120);
    };
  }

  function setVH() {
    var h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty('--vh', h + 'px');
  }
  setVH();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', function () {
      setVH();
      logo(mode, true);
      toBottom(true);
    });
    window.visualViewport.addEventListener('scroll', function () {
      window.scrollTo(0, 0);
    });
  }
  window.addEventListener('resize', function () {
    setVH();
    logo(mode, true);
  });
  function logoPos(m) {
    var H = ph.clientHeight;
    if (m === 'splash') return [0, 1];
    if (m === 'home') return [-H * 0.25, 0.9];
    if (m === 'chatEmpty') return [0, 0.9];
    return [26 - H / 2, 0.425];
  }
  function logo(m, instant) {
    var l = $('logo'),
      p = logoPos(m),
      T = m === 'top' || m === 'chatTop';
    mode = m;
    var t = 'translate(-50%,-50%) translateY(' + p[0] + 'px) scale(' + p[1] + ')';
    if (instant) {
      l.style.transition = 'none';
      l.classList.toggle('tight', T);
      l.style.transform = t;
      void l.offsetWidth;
      l.style.transition = '';
      return;
    }
    l.classList.toggle('tight', T);
    l.style.transform = t;
  }
  function show(n) {
    ['splash', 'home', 'chat', 'genres', 'list', 'work', 'detail'].forEach(function (s) {
      $('s-' + s).classList.toggle('on', s === n);
    });
  }
  var lastFocus = null;
  function openModal(t) {
    lastFocus = t || document.activeElement;
    var o = $('ov');
    o.classList.add('on');
    o.setAttribute('aria-hidden', 'false');
    setTimeout(function () {
      var b = o.querySelector('.tb');
      if (b)
        try {
          b.focus();
        } catch (e) {}
    }, 60);
  }
  function closeModal(restore) {
    var o = $('ov');
    if (!o.classList.contains('on')) return;
    o.classList.remove('on');
    o.setAttribute('aria-hidden', 'true');
    if (restore === true && lastFocus)
      try {
        lastFocus.focus();
      } catch (e) {}
  }
  document.addEventListener('keydown', function (e) {
    var o = $('ov');
    if (!o.classList.contains('on')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(true);
    } else if (e.key === 'Tab') {
      var f = o.querySelectorAll('.tb'),
        a1 = f[0],
        z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a1) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a1.focus();
      }
    }
  });
  function focusScreen(n) {
    var s = $('s-' + n);
    if (!s) return;
    s.setAttribute('tabindex', '-1');
    try {
      s.focus({ preventScroll: true });
    } catch (e) {}
  }
  function render(n) {
    closeModal();
    show(n);
    focusScreen(n);
    if (n === 'chat') {
      logo(first ? 'chatEmpty' : 'chatTop');
      startEmpty();
      setTimeout(function () {
        toBottom(true);
      }, 0);
    } else if (n === 'home') {
      logo('home');
      stopHints();
    } else {
      logo('top');
      stopHints();
    }
  }
  function go(n) {
    stack = stack.slice(0, pos + 1);
    stack.push(n);
    pos = stack.length - 1;
    try {
      history.pushState({ s: n, i: pos }, '', '#' + n);
    } catch (e) {}
    render(n);
  }
  function back() {
    if (pos < 1) return;
    try {
      if (history.state && typeof history.state.i === 'number' && history.state.i > 0) {
        history.back();
        return;
      }
    } catch (e) {}
    pos--;
    render(stack[pos]);
  }
  window.addEventListener('popstate', function (e) {
    var i = e.state && typeof e.state.i === 'number' ? e.state.i : 0;
    if (i >= stack.length) i = stack.length - 1;
    if (i === pos) return;
    pos = i;
    render(stack[pos]);
  });
  $('b-req').onclick = function () {
    go('chat');
  };
  $('b-tpl').onclick = function () {
    go('genres');
  };
  $('b-work').onclick = function () {
    go('work');
  };
  function navTo(n) {
    return function () {
      if (mode === 'splash' || stack[pos] === n) return;
      go(n);
    };
  }
  $('n-home').onclick = navTo('home');
  $('n-tpl').onclick = navTo('genres');
  $('n-work').onclick = navTo('work');
  $('n-req').onclick = navTo('chat');
  ['back-chat', 'back-genres', 'back-list', 'back-work', 'back-detail'].forEach(function (i) {
    $(i).onclick = back;
  });

  function bx(w, h, col, r, mt) {
    return (
      '<div style="height:' +
      h +
      'px;width:' +
      w +
      ';background:' +
      col +
      ';border-radius:' +
      r +
      'px;margin-top:' +
      mt +
      'px"></div>'
    );
  }
  function mock(a, dark, v, h) {
    var c = dark
        ? { bg: '#1B2A4A', bar: '#32456B', ln: '#4A5E86' }
        : { bg: '#F3EFE8', bar: '#D9D1BC', ln: '#C9C1AD' },
      k = h / 130;
    var s =
      '<div style="background:' +
      c.bg +
      ';height:' +
      h +
      'px;overflow:hidden"><div style="height:' +
      10 * k +
      'px;background:' +
      c.bar +
      '"></div><div style="padding:' +
      12 * k +
      'px ' +
      14 * k +
      'px">';
    if (v === 0)
      s +=
        bx('60%', 9 * k, c.ln, 5, 0) +
        bx('40%', 7 * k, c.ln, 4, 7 * k) +
        bx(56 * k + 'px', 20 * k, a, 10, 12 * k);
    if (v === 1)
      s +=
        '<div style="display:flex;gap:' +
        8 * k +
        'px"><div style="flex:1;height:' +
        56 * k +
        'px;background:' +
        c.ln +
        ';border-radius:8px"></div><div style="flex:1;height:' +
        56 * k +
        'px;background:' +
        a +
        ';border-radius:8px"></div></div>' +
        bx('50%', 7 * k, c.ln, 4, 10 * k);
    if (v === 2)
      s +=
        '<div style="width:' +
        38 * k +
        'px;height:' +
        38 * k +
        'px;border-radius:50%;background:' +
        a +
        ';margin:0 auto"></div><div style="height:' +
        8 * k +
        'px;width:60%;background:' +
        c.ln +
        ';border-radius:5px;margin:' +
        10 * k +
        'px auto 0"></div><div style="height:' +
        6 * k +
        'px;width:40%;background:' +
        c.ln +
        ';border-radius:4px;margin:' +
        7 * k +
        'px auto 0"></div>';
    if (v === 3)
      s +=
        '<div style="display:flex;gap:' +
        10 * k +
        'px"><div style="width:42%;height:' +
        66 * k +
        'px;background:' +
        a +
        ';border-radius:8px"></div><div style="flex:1">' +
        bx('100%', 8 * k, c.ln, 5, 0) +
        bx('70%', 7 * k, c.ln, 4, 8 * k) +
        bx('50%', 7 * k, c.ln, 4, 8 * k) +
        '</div></div>';
    if (v === 4)
      s +=
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:' +
        7 * k +
        'px"><div style="height:' +
        30 * k +
        'px;background:' +
        c.ln +
        ';border-radius:7px"></div><div style="height:' +
        30 * k +
        'px;background:' +
        a +
        ';border-radius:7px"></div><div style="height:' +
        30 * k +
        'px;background:' +
        a +
        ';border-radius:7px;opacity:.6"></div><div style="height:' +
        30 * k +
        'px;background:' +
        c.ln +
        ';border-radius:7px"></div></div>';
    if (v === 5)
      s +=
        '<div style="display:flex;gap:' +
        6 * k +
        'px"><div style="flex:2;height:' +
        66 * k +
        'px;background:' +
        a +
        ';border-radius:8px"></div><div style="flex:1;display:flex;flex-direction:column;gap:' +
        6 * k +
        'px"><div style="flex:1;background:' +
        c.ln +
        ';border-radius:7px"></div><div style="flex:1;background:' +
        c.ln +
        ';border-radius:7px;opacity:.7"></div></div></div>';
    if (v === 6)
      s +=
        '<div style="display:flex;gap:' +
        6 * k +
        'px;align-items:flex-end"><div style="flex:1;height:' +
        44 * k +
        'px;background:' +
        c.ln +
        ';border-radius:7px"></div><div style="flex:1;height:' +
        62 * k +
        'px;background:' +
        a +
        ';border-radius:7px"></div><div style="flex:1;height:' +
        44 * k +
        'px;background:' +
        c.ln +
        ';border-radius:7px"></div></div>';
    if (v === 7)
      s += [0, 1, 2]
        .map(function () {
          return (
            '<div style="display:flex;gap:' +
            8 * k +
            'px;margin-bottom:' +
            7 * k +
            'px"><div style="width:' +
            20 * k +
            'px;height:' +
            20 * k +
            'px;background:' +
            a +
            ';border-radius:5px;flex:none"></div><div style="flex:1">' +
            bx('90%', 6 * k, c.ln, 4, 0) +
            bx('55%', 5 * k, c.ln, 3, 5 * k) +
            '</div></div>'
          );
        })
        .join('');
    return s + '</div></div>';
  }
  var PROJECTS = [
    {
      name: 'Hush',
      tag: 'Chat App · Mobile · Light',
      desc: 'A single-file mobile chat app with chats, calls and status tabs.',
      acc: '#4C7A6B',
      dark: false,
      v: 1,
    },
    {
      name: 'LegalPDF',
      tag: 'Web Tools · Light',
      desc: 'Browser-based PDF tools: redact, merge, split, optimize and Bates numbering.',
      acc: '#5B7FA8',
      dark: false,
      v: 0,
    },
    {
      name: 'Syed',
      tag: 'Portfolio · Desktop · Dark',
      desc: 'A hero website with a moving fluted-glass background and a 3D corridor carousel.',
      acc: '#B8945A',
      dark: true,
      v: 3,
    },
    {
      name: 'Gallery Corridor',
      tag: '3D Experience · Scroll',
      desc: 'A realistic 3D gallery hallway that you scroll through.',
      acc: '#8A5FA3',
      dark: true,
      v: 2,
    },
  ];
  var ARROW =
    '<svg class="ic" viewBox="0 0 24 24" style="font-size:18px;color:var(--soft)"><path d="M17 7l-10 10"/><path d="M8 7l9 0l0 9"/></svg>';
  PROJECTS.forEach(function (p) {
    var c = document.createElement('div');
    c.className = 'tc link';
    c.setAttribute('role', 'button');
    c.tabIndex = 0;
    c.onkeydown = function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        c.click();
      }
    };
    c.innerHTML =
      '<div>' +
      mock(p.acc, p.dark, p.v, 120) +
      '</div><div class="tf"><div><div class="tn"></div><div class="tt"></div></div>' +
      ARROW +
      '</div>';
    c.querySelector('.tn').textContent = p.name;
    c.querySelector('.tt').textContent = p.tag;
    c.onclick = function () {
      cur = p;
      $('dpv').innerHTML = mock(p.acc, p.dark, p.v, 170);
      $('dn').textContent = p.name;
      $('dt').textContent = p.tag;
      $('dd').textContent = p.desc;
      go('detail');
    };
    $('wl').appendChild(c);
  });
  $('b-like').onclick = function () {
    if (!cur) return;
    S.ref = cur.name;
    $('inp').value =
      "I'd like a " +
      ({ Hush: 'mobile app', LegalPDF: 'web app', Syed: 'website', 'Gallery Corridor': 'website' }[
        cur.name
      ] || 'website') +
      ' like "' +
      cur.name +
      '". ';
    grow();
    upd();
    go('chat');
  };
  var genres = [
    'Portfolio',
    'Business',
    'E-commerce',
    'Blog',
    'Agency',
    'Restaurant',
    'Real Estate',
    'Fitness',
    'SaaS',
    'Photography',
  ];
  var tplNames = ['Classic', 'Minimal', 'Bold', 'Elegant'];
  var SIG = {
    Portfolio: 3,
    Business: 0,
    'E-commerce': 4,
    Blog: 7,
    Agency: 1,
    Restaurant: 2,
    'Real Estate': 5,
    Fitness: 2,
    SaaS: 6,
    Photography: 5,
  };
  var ACC = ['#B8945A', '#4C7A6B', '#8A5FA3', '#5B7FA8', '#C0603E', '#3E8E9A'];
  genres.forEach(function (g) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'gc';
    d.textContent = g;
    d.onclick = function () {
      sel.genre = g;
      $('mt').textContent = g;
      openModal(d);
    };
    $('gc').appendChild(d);
  });
  $('ov').onclick = function (e) {
    if (e.target === $('ov')) closeModal(true);
  };
  Array.prototype.forEach.call(document.querySelectorAll('.tb'), function (b) {
    b.onclick = function () {
      sel.theme = b.getAttribute('data-t');
      Array.prototype.forEach.call(document.querySelectorAll('.tb'), function (x) {
        x.setAttribute('aria-pressed', String(x === b));
      });
      closeModal();
      renderList();
      setTimeout(function () {
        go('list');
      }, 200);
    };
  });
  function renderList() {
    $('lh').textContent = sel.genre + ' · ' + sel.theme + ' · layout previews';
    var tl = $('tl');
    tl.innerHTML = '';
    tl.scrollTop = 0;
    tplNames.forEach(function (n, i) {
      var name = sel.genre + ' · ' + n,
        card = document.createElement('div');
      card.className = 'tc';
      var gi = genres.indexOf(sel.genre),
        vi = ((SIG[sel.genre] || 0) + [0, 1, 3, 5][i]) % 8,
        ac = ACC[(gi * 2 + i) % ACC.length];
      var inner =
        sel.theme === 'Both'
          ? '<div>' + mock(ac, false, vi, 96) + '</div><div>' + mock(ac, true, vi, 96) + '</div>'
          : '<div>' + mock(ac, sel.theme === 'Dark', vi, 96) + '</div>';
      card.innerHTML =
        '<div class="pv">' +
        inner +
        '</div><div class="tf"><div><div class="tn"></div><div class="tt"></div></div></div>';
      card.querySelector('.tn').textContent = name;
      card.querySelector('.tt').textContent = sel.theme + ' theme';
      var b = document.createElement('button');
      b.className = 'use';
      b.textContent = 'Use this';
      b.onclick = function () {
        useTemplate(name);
      };
      card.querySelector('.tf').appendChild(b);
      tl.appendChild(card);
    });
  }
  function useTemplate(name) {
    S.ref = name + ' (' + sel.theme + ')';
    var th =
      sel.theme === 'Both'
        ? 'both light and dark themes'
        : 'a ' + sel.theme.toLowerCase() + ' theme';
    var gl = sel.genre.toLowerCase();
    $('inp').value =
      "I'd like " +
      (/^[aeiou]/.test(gl) ? 'an ' : 'a ') +
      gl +
      ' website with ' +
      th +
      ', based on the "' +
      name +
      '" template. ';
    grow();
    upd();
    go('chat');
  }
  function boot() {
    show('splash');
    logo('splash', true);
    try {
      history.replaceState({ s: 'home', i: 0 }, '', '#home');
    } catch (e) {}
    var fp;
    try {
      fp =
        document.fonts && document.fonts.load
          ? Promise.race([
              Promise.all([
                document.fonts.load('700 40px Inter'),
                document.fonts.load('400 34px "Instrument Serif"'),
              ]),
              new Promise(function (r) {
                setTimeout(r, 1500);
              }),
            ])
          : Promise.resolve();
    } catch (e) {
      fp = Promise.resolve();
    }
    fp.catch(function () {}).then(function () {
      $('logo').animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: RM ? 1 : 900,
        easing: 'ease',
      });
      var seen = false;
      try {
        seen = localStorage.getItem('acrux_seen') === '1';
        localStorage.setItem('acrux_seen', '1');
      } catch (e) {}
      setTimeout(
        function () {
          render('home');
        },
        RM ? 300 : seen ? 700 : 1600,
      );
    });
  }
  boot();
})();
