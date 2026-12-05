(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    am = $('am'),
    att = $('att'),
    tray = $('tray');
  var MAXI = 3,
    MAXF = 5,
    MAXB = 10 * 1024 * 1024,
    MAXT = 25 * 1024 * 1024,
    items = [],
    sent = [],
    hT,
    BLK = {
      exe: 1,
      msi: 1,
      bat: 1,
      cmd: 1,
      com: 1,
      scr: 1,
      apk: 1,
      jar: 1,
      dmg: 1,
      vbs: 1,
      ps1: 1,
      sh: 1,
      app: 1,
      pif: 1,
      lnk: 1,
      dll: 1,
    },
    FOLDER =
      '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4h6l2,2h8q0.83,0 1.41,0.59Q22,7.18 22,8V18q0,0.82-0.59,1.41T20,20H4Zm0-2H20V8H11.18l-2-2H4V18Zm0,0V6V8V18Z"/></svg>';

  var BASE = 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z M14 3v5h5';
  var GL = {
    code: 'M10.2 12.6l-2 2l2 2 M13.8 12.6l2 2l-2 2',
    css: 'M10.2 12v6 M13.8 12v6 M8.6 14h6.8 M8.6 16.2h6.8',
    js: 'M10.4 12c-1.1 0-1.4.6-1.4 1.5v.4c0 .6-.3 1.1-1 1.1c.7 0 1 .5 1 1.1v.4c0 .9.3 1.5 1.4 1.5 M13.6 12c1.1 0 1.4.6 1.4 1.5v.4c0 .6.3 1.1 1 1.1c-.7 0-1 .5-1 1.1v.4c0 .9-.3 1.5-1.4 1.5',
    txt: 'M8.5 12.5h7 M8.5 15h7 M8.5 17.5h4',
    sheet: 'M8.5 12.5h7v5h-7z M8.5 15h7 M12 12.5v5',
    zip: 'M12 11v1.6 M12 14v1.6 M12 17v1.4',
  };
  var EXT = {
    html: 'code',
    htm: 'code',
    xml: 'code',
    php: 'code',
    py: 'code',
    java: 'code',
    c: 'code',
    cpp: 'code',
    cs: 'code',
    go: 'code',
    rb: 'code',
    sh: 'code',
    vue: 'code',
    svelte: 'code',
    css: 'css',
    scss: 'css',
    sass: 'css',
    less: 'css',
    js: 'js',
    jsx: 'js',
    ts: 'js',
    tsx: 'js',
    mjs: 'js',
    json: 'js',
    sql: 'sql',
    txt: 'txt',
    md: 'txt',
    rtf: 'txt',
    pdf: 'txt',
    doc: 'txt',
    docx: 'txt',
    odt: 'txt',
    csv: 'sheet',
    xls: 'sheet',
    xlsx: 'sheet',
    ods: 'sheet',
    zip: 'zip',
    rar: 'zip',
    '7z': 'zip',
    tar: 'zip',
    gz: 'zip',
  };
  var ASSET_FILE_PATHS = {
    html: 'M0,15V9H1.5v2h2V9H5v6H3.5V12.5h-2V15H0Zm7.75,0V10.5H6V9h5v1.5H9.25V15H7.75ZM12,15V10q0-0.43 0.29-0.71T13,9h4.5q0.43,0 0.71,0.29T18.5,10v5H17V10.5H16V14H14.5V10.5h-1V15H12Zm8,0V9h1.5v4.5H24V15H20Z',
    htm: 'M0,15V9H1.5v2h2V9H5v6H3.5V12.5h-2V15H0Zm7.75,0V10.5H6V9h5v1.5H9.25V15H7.75ZM12,15V10q0-0.43 0.29-0.71T13,9h4.5q0.43,0 0.71,0.29T18.5,10v5H17V10.5H16V14H14.5V10.5h-1V15H12Zm8,0V9h1.5v4.5H24V15H20Z',
    css: 'M10.5,15q-0.42,0-0.71-0.29T9.5,14V13H11v0.5h2v-1H10.5q-0.42,0-0.71-0.29Q9.5,11.93 9.5,11.5V10q0-0.43 0.29-0.71T10.5,9h3q0.43,0 0.71,0.29T14.5,10v1H13V10.5H11v1h2.5q0.43,0 0.71,0.29T14.5,12.5V14q0,0.42-0.29,0.71T13.5,15h-3ZM17,15q-0.43,0-0.71-0.29T16,14V13h1.5v0.5h2v-1H17q-0.43,0-0.71-0.29Q16,11.93 16,11.5V10q0-0.43 0.29-0.71T17,9h3q0.43,0 0.71,0.29T21,10v1H19.5V10.5h-2v1H20q0.43,0 0.71,0.29T21,12.5V14q0,0.42-0.29,0.71T20,15H17ZM4,15q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H7Q7.43,9 7.71,9.29T8,10v1H6.5V10.5h-2v3h2V13H8v1q0,0.42-0.29,0.71T7,15H4Z',
    scss: 'M10.5,15q-0.42,0-0.71-0.29T9.5,14V13H11v0.5h2v-1H10.5q-0.42,0-0.71-0.29Q9.5,11.93 9.5,11.5V10q0-0.43 0.29-0.71T10.5,9h3q0.43,0 0.71,0.29T14.5,10v1H13V10.5H11v1h2.5q0.43,0 0.71,0.29T14.5,12.5V14q0,0.42-0.29,0.71T13.5,15h-3ZM17,15q-0.43,0-0.71-0.29T16,14V13h1.5v0.5h2v-1H17q-0.43,0-0.71-0.29Q16,11.93 16,11.5V10q0-0.43 0.29-0.71T17,9h3q0.43,0 0.71,0.29T21,10v1H19.5V10.5h-2v1H20q0.43,0 0.71,0.29T21,12.5V14q0,0.42-0.29,0.71T20,15H17ZM4,15q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H7Q7.43,9 7.71,9.29T8,10v1H6.5V10.5h-2v3h2V13H8v1q0,0.42-0.29,0.71T7,15H4Z',
    sass: 'M10.5,15q-0.42,0-0.71-0.29T9.5,14V13H11v0.5h2v-1H10.5q-0.42,0-0.71-0.29Q9.5,11.93 9.5,11.5V10q0-0.43 0.29-0.71T10.5,9h3q0.43,0 0.71,0.29T14.5,10v1H13V10.5H11v1h2.5q0.43,0 0.71,0.29T14.5,12.5V14q0,0.42-0.29,0.71T13.5,15h-3ZM17,15q-0.43,0-0.71-0.29T16,14V13h1.5v0.5h2v-1H17q-0.43,0-0.71-0.29Q16,11.93 16,11.5V10q0-0.43 0.29-0.71T17,9h3q0.43,0 0.71,0.29T21,10v1H19.5V10.5h-2v1H20q0.43,0 0.71,0.29T21,12.5V14q0,0.42-0.29,0.71T20,15H17ZM4,15q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H7Q7.43,9 7.71,9.29T8,10v1H6.5V10.5h-2v3h2V13H8v1q0,0.42-0.29,0.71T7,15H4Z',
    less: 'M10.5,15q-0.42,0-0.71-0.29T9.5,14V13H11v0.5h2v-1H10.5q-0.42,0-0.71-0.29Q9.5,11.93 9.5,11.5V10q0-0.43 0.29-0.71T10.5,9h3q0.43,0 0.71,0.29T14.5,10v1H13V10.5H11v1h2.5q0.43,0 0.71,0.29T14.5,12.5V14q0,0.42-0.29,0.71T13.5,15h-3ZM17,15q-0.43,0-0.71-0.29T16,14V13h1.5v0.5h2v-1H17q-0.43,0-0.71-0.29Q16,11.93 16,11.5V10q0-0.43 0.29-0.71T17,9h3q0.43,0 0.71,0.29T21,10v1H19.5V10.5h-2v1H20q0.43,0 0.71,0.29T21,12.5V14q0,0.42-0.29,0.71T20,15H17ZM4,15q-0.42,0-0.71-0.29T3,14V10Q3,9.57 3.29,9.29T4,9H7Q7.43,9 7.71,9.29T8,10v1H6.5V10.5h-2v3h2V13H8v1q0,0.42-0.29,0.71T7,15H4Z',
    js: 'M7.5,15q-0.63,0-1.06-0.44T6,13.5v-1H7.5v1H9V9h1.5v4.5q0,0.63-0.44,1.06T9,15H7.5ZM13,15q-0.42,0-0.71-0.29T12,14V13h1.5v0.5h2v-1H13q-0.42,0-0.71-0.29Q12,11.93 12,11.5V10q0-0.43 0.29-0.71T13,9h3q0.43,0 0.71,0.29T17,10v1H15.5V10.5h-2v1H16q0.43,0 0.71,0.29T17,12.5V14q0,0.42-0.29,0.71T16,15H13Z',
    jsx: 'M7.5,15q-0.63,0-1.06-0.44T6,13.5v-1H7.5v1H9V9h1.5v4.5q0,0.63-0.44,1.06T9,15H7.5ZM13,15q-0.42,0-0.71-0.29T12,14V13h1.5v0.5h2v-1H13q-0.42,0-0.71-0.29Q12,11.93 12,11.5V10q0-0.43 0.29-0.71T13,9h3q0.43,0 0.71,0.29T17,10v1H15.5V10.5h-2v1H16q0.43,0 0.71,0.29T17,12.5V14q0,0.42-0.29,0.71T16,15H13Z',
    ts: 'M7.5,15q-0.63,0-1.06-0.44T6,13.5v-1H7.5v1H9V9h1.5v4.5q0,0.63-0.44,1.06T9,15H7.5ZM13,15q-0.42,0-0.71-0.29T12,14V13h1.5v0.5h2v-1H13q-0.42,0-0.71-0.29Q12,11.93 12,11.5V10q0-0.43 0.29-0.71T13,9h3q0.43,0 0.71,0.29T17,10v1H15.5V10.5h-2v1H16q0.43,0 0.71,0.29T17,12.5V14q0,0.42-0.29,0.71T16,15H13Z',
    tsx: 'M7.5,15q-0.63,0-1.06-0.44T6,13.5v-1H7.5v1H9V9h1.5v4.5q0,0.63-0.44,1.06T9,15H7.5ZM13,15q-0.42,0-0.71-0.29T12,14V13h1.5v0.5h2v-1H13q-0.42,0-0.71-0.29Q12,11.93 12,11.5V10q0-0.43 0.29-0.71T13,9h3q0.43,0 0.71,0.29T17,10v1H15.5V10.5h-2v1H16q0.43,0 0.71,0.29T17,12.5V14q0,0.42-0.29,0.71T16,15H13Z',
    mjs: 'M7.5,15q-0.63,0-1.06-0.44T6,13.5v-1H7.5v1H9V9h1.5v4.5q0,0.63-0.44,1.06T9,15H7.5ZM13,15q-0.42,0-0.71-0.29T12,14V13h1.5v0.5h2v-1H13q-0.42,0-0.71-0.29Q12,11.93 12,11.5V10q0-0.43 0.29-0.71T13,9h3q0.43,0 0.71,0.29T17,10v1H15.5V10.5h-2v1H16q0.43,0 0.71,0.29T17,12.5V14q0,0.42-0.29,0.71T16,15H13Z',
    xml: 'M6,17L1,12L6,7L7.4,8.4L3.83,12L7.4,15.6L6,17Zm4.45,3.3l-1.9-0.6l5-16l1.9,0.6l-5,16ZM18,17l-1.4-1.4L20.18,12L16.6,8.4L18,7l5,5l-5,5Z',
    sql: 'M4,15q-0.42,0-0.71-0.29T3,14V13H4.5v0.5h2v-1H4q-0.42,0-0.71-0.29Q3,11.93 3,11.5V10Q3,9.57 3.29,9.29T4,9H7Q7.43,9 7.71,9.29T8,10v1H6.5V10.5h-2v1H7q0.43,0 0.71,0.29T8,12.5V14q0,0.42-0.29,0.71T7,15H4Zm7.75,1.5V15H11q-0.42,0-0.71-0.29T10,14V10q0-0.43 0.29-0.71T11,9h3q0.43,0 0.71,0.29T15,10v4q0,0.42-0.29,0.71T14,15H13.25v1.5h-1.5Zm-0.25-3h2v-3h-2v3ZM17,9h1.5v4.5H21V15H17V9Z',
  };
  function ficon(name) {
    var e = (String(name).split('.').length > 1 ? String(name).split('.').pop() : '').toLowerCase(),
      k = EXT[e];
    if (ASSET_FILE_PATHS[e])
      return (
        '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
        ASSET_FILE_PATHS[e] +
        '"/></svg>'
      );
    if (!k) return FOLDER;
    return (
      '<svg class="mi st" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      BASE +
      '"/><path d="' +
      GL[k] +
      '"/></svg>'
    );
  }
  $('fImg').multiple = true;
  $('fDoc').multiple = true;
  function shut() {
    am.classList.remove('on');
    att.setAttribute('aria-expanded', 'false');
  }
  att.onclick = function (e) {
    e.stopPropagation();
    var o = !am.classList.contains('on');
    am.classList.toggle('on', o);
    att.setAttribute('aria-expanded', String(o));
  };
  document.addEventListener('click', function (e) {
    if (!am.contains(e.target)) shut();
  });
  $('pk-img').onclick = function () {
    shut();
    $('fImg').click();
  };
  $('pk-doc').onclick = function () {
    shut();
    $('fDoc').click();
  };
  function count(img) {
    return items.concat(sent).filter(function (x) {
      return x.img === img;
    }).length;
  }
  function tot() {
    return items.concat(sent).reduce(function (a, x) {
      return a + (x.file ? x.file.size : 0);
    }, 0);
  }
  function draw() {
    tray.innerHTML = '';
    items
      .filter(function (x) {
        return x.img;
      })
      .concat(
        items.filter(function (x) {
          return !x.img;
        }),
      )
      .forEach(function (it) {
        var c = document.createElement('div');
        if (it.img) {
          c.className = 'tthumb';
          c.innerHTML =
            '<img alt="Selected photo"><button type="button" aria-label="Remove photo">\u00d7</button>';
          c.querySelector('img').src = it.url;
        } else {
          c.className = 'tchip';
          c.innerHTML =
            ficon(it.name) +
            '<span></span><button type="button" aria-label="Remove file">\u00d7</button>';
          c.querySelector('span').textContent = it.name;
        }
        c.querySelector('button').onclick = function () {
          if (it.img) URL.revokeObjectURL(it.url);
          items.splice(items.indexOf(it), 1);
          draw();
        };
        tray.appendChild(c);
      });
    tray.classList.toggle('on', items.length > 0);
  }
  function hint(m) {
    var h = document.createElement('div');
    h.className = 'thint';
    h.textContent = m;
    tray.appendChild(h);
    tray.classList.add('on');
    clearTimeout(hT);
    hT = setTimeout(function () {
      h.remove();
      if (!items.length) tray.classList.remove('on');
    }, 2600);
  }
  function addFiles(list) {
    var msg = '';
    Array.prototype.forEach.call(list, function (f) {
      var img = f.type.indexOf('image/') === 0,
        ext = (f.name.split('.').pop() || '').toLowerCase();
      if (BLK[ext]) {
        msg = "This file type isn't supported";
        return;
      }
      if (f.size > MAXB) {
        msg = 'Each file can be up to 10 MB';
        return;
      }
      if (tot() + f.size > MAXT) {
        msg = 'Total size is limited to 25 MB';
        return;
      }
      if (count(img) >= (img ? MAXI : MAXF)) {
        msg = img ? 'You can add up to 3 photos' : 'You can add up to 5 files';
        return;
      }
      items.push({ img: img, name: f.name, url: img ? URL.createObjectURL(f) : '', file: f });
    });
    draw();
    if (msg) hint(msg);
  }
  ['fImg', 'fDoc'].forEach(function (id) {
    $(id).onchange = function () {
      if (this.files && this.files.length) addFiles(this.files);
      this.value = '';
    };
  });
  function block(list) {
    var w = document.createElement('div');
    w.className = 'satt';
    var im = list.filter(function (x) {
        return x.img;
      }),
      fl = list.filter(function (x) {
        return !x.img;
      });
    if (im.length) {
      var r = document.createElement('div');
      r.className = 'srow n' + Math.min(im.length, 3);
      im.forEach(function (it) {
        var e = document.createElement('img');
        e.alt = 'Photo';
        e.src = it.url;
        r.appendChild(e);
      });
      w.appendChild(r);
    }
    fl.forEach(function (it) {
      var d = document.createElement('div');
      d.className = 'sfile';
      d.innerHTML = ficon(it.name) + '<span></span>';
      d.querySelector('span').textContent = it.name;
      w.appendChild(d);
    });
    return w;
  }
  function take() {
    var l = items.slice();
    items = [];
    draw();
    l.forEach(function (x) {
      sent.push(x);
    });
    return l;
  }
  window.ACX = {
    take: take,
    block: block,
    files: function () {
      return sent
        .map(function (x) {
          return x.file;
        })
        .filter(Boolean);
    },
    count: function () {
      return sent.length;
    },
    clear: function () {
      sent = [];
    },
  };
})();
