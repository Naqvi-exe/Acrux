(function () {
  var THEMES = ['white', 'blue', 'charcoal'];
  var CELL = 5,
    EDGE = 0.3,
    HEAD = 14,
    SWELL = 22,
    TAIL = 26,
    WIGGLE = 0.35,
    IDLE = 160,
    FILL = 1300,
    LIMIT = 9000;
  var SEGMENTS = [
    [],
    [3, 0],
    [0, 1],
    [3, 1],
    [1, 2],
    [3, 0, 1, 2],
    [0, 2],
    [3, 2],
    [2, 3],
    [0, 2],
    [0, 1, 2, 3],
    [1, 2],
    [3, 1],
    [0, 1],
    [3, 0],
    [],
  ];

  var wide = window.matchMedia('(min-width:481px)'),
    still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var stage = document.querySelector('.stage'),
    intro = stage.querySelector('.intro');
  var current = 0,
    ink = null,
    armed = true,
    pointer = null,
    width = window.innerWidth;

  function paint(element, index) {
    THEMES.forEach(function (name, i) {
      element.classList.toggle(name, i === index);
    });
  }

  function createLayer(index) {
    var layer = document.createElement('div'),
      copy = intro.cloneNode(true);
    layer.className = 'stage ink';
    layer.inert = true;
    layer.setAttribute('aria-hidden', 'true');
    layer.style.clipPath = 'inset(50%)';
    copy.querySelectorAll('[id]').forEach(function (node) {
      node.removeAttribute('id');
    });
    layer.appendChild(copy);
    layer.appendChild(document.createElement('div')).className = 'side';
    paint(layer, index);
    document.body.appendChild(layer);
    return layer;
  }

  function createGrid(width, height) {
    var columns = Math.ceil(width / CELL) + 5,
      rows = Math.ceil(height / CELL) + 5,
      stride = columns + 1,
      size = stride * (rows + 1);
    return {
      columns: columns,
      rows: rows,
      stride: stride,
      size: size,
      origin: -2 * CELL,
      open: 0,
      value: new Float32Array(size),
      peak: new Float32Array(size),
      sum: new Float32Array(size),
      warpX: new Float32Array(size),
      warpY: new Float32Array(size),
      keep: new Uint8Array(size),
      stack: new Int32Array(size),
      linkA: new Int32Array(2 * size),
      linkB: new Int32Array(2 * size),
      seen: new Uint8Array(2 * size),
    };
  }

  function addPoint(x, y, fresh) {
    var now = performance.now(),
      points = ink.points,
      last = points[points.length - 1];
    x /= ink.scale;
    y /= ink.scale;
    if (!last || fresh) {
      points.push({ x: x, y: y, time: now, length: last ? last.length : 0 });
      ink.moved = now;
      return;
    }
    var dx = x - last.x,
      dy = y - last.y,
      distance = Math.hypot(dx, dy),
      steps = Math.ceil(distance / 2.5);
    if (distance < 2) return;
    for (var i = 1; i <= steps; i++) {
      var part = i / steps;
      points.push({
        x: last.x + dx * part,
        y: last.y + dy * part,
        time: last.time + (now - last.time) * part,
        length: last.length + distance * part,
      });
    }
    ink.moved = now;
  }

  function radiusOf(point, now) {
    var points = ink.points,
      behind = points[points.length - 1].length - point.length,
      flood = ink.flood / FILL;
    return (
      HEAD +
      SWELL * (1 - Math.exp((point.time - now) / 260)) +
      Math.min(behind * 0.12, TAIL) +
      ink.diagonal * flood * flood
    );
  }

  function warpGrid(now) {
    var grid = ink.grid,
      time = now / 1000,
      amplitude = (5 + Math.min(radiusOf(ink.points[0], now) * 0.12, 14)) * WIGGLE;
    for (var row = 0, n = 0; row <= grid.rows; row++) {
      var y = grid.origin + row * CELL;
      for (var column = 0; column <= grid.columns; column++, n++) {
        var x = grid.origin + column * CELL;
        grid.warpX[n] =
          x +
          amplitude *
            (Math.sin(y * 0.05 + time * 1.9 + Math.sin(x * 0.03)) +
              0.6 * Math.sin(x * 0.09 - time * 2.6 + y * 0.04) +
              0.3 * Math.sin((x + y) * 0.17 + time * 4));
        grid.warpY[n] =
          y +
          amplitude *
            (Math.sin(x * 0.055 - time * 2.1 + Math.sin(y * 0.035)) +
              0.6 * Math.sin(y * 0.1 + time * 2.9 + x * 0.03) +
              0.3 * Math.sin((x - y) * 0.16 - time * 3.6));
      }
    }
    return amplitude * 2.2;
  }

  function stamp(point, radius, weight, reach) {
    var grid = ink.grid,
      outer = radius * 1.5,
      limit = outer * outer,
      bound = outer + reach;
    var left = Math.max(0, Math.floor((point.x - bound - grid.origin) / CELL)),
      right = Math.min(grid.columns, Math.ceil((point.x + bound - grid.origin) / CELL));
    var top = Math.max(0, Math.floor((point.y - bound - grid.origin) / CELL)),
      bottom = Math.min(grid.rows, Math.ceil((point.y + bound - grid.origin) / CELL));
    for (var row = top; row <= bottom; row++) {
      for (var column = left, n = row * grid.stride + left; column <= right; column++, n++) {
        var dx = grid.warpX[n] - point.x,
          dy = grid.warpY[n] - point.y,
          square = dx * dx + dy * dy;
        if (square >= limit) continue;
        var falloff = 1 - square / limit,
          strength = falloff * falloff;
        grid.sum[n] += strength * weight;
        if (strength > grid.peak[n]) grid.peak[n] = strength;
      }
    }
  }

  function buildField(now) {
    var grid = ink.grid,
      points = ink.points,
      reach = warpGrid(now),
      time = now / 1000,
      weight = 0,
      stamped = -Infinity;
    grid.peak.fill(0);
    grid.sum.fill(0);
    points.forEach(function (point, i) {
      var radius = radiusOf(point, now);
      weight++;
      if (i < points.length - 1 && point.length - stamped < radius * 0.2) return;
      stamp(point, radius, weight, reach);
      stamped = point.length;
      weight = 0;
    });
    grid.open = 0;
    for (var row = 0, n = 0; row <= grid.rows; row++) {
      for (var column = 0; column <= grid.columns; column++, n++) {
        if (!row || !column || row === grid.rows || column === grid.columns) {
          grid.value[n] = -1;
          continue;
        }
        var x = grid.origin + column * CELL,
          y = grid.origin + row * CELL,
          body = grid.peak[n] + 0.35 * (grid.sum[n] - grid.peak[n]);
        var noise =
          body > 0
            ? Math.sin(x * 0.11 + time * 1.7 + Math.sin(y * 0.07 + time * 1.1)) * 0.5 +
              Math.sin(y * 0.13 - time * 2.1 + x * 0.05) * 0.35 +
              Math.sin((x + y) * 0.19 + time * 2.9) * 0.25
            : 0;
        grid.value[n] = body + WIGGLE * 0.5 * noise * Math.min(1, body * 4);
        if (grid.value[n] <= EDGE) grid.open++;
      }
    }
    if (grid.open) removeIslands();
  }

  function removeIslands() {
    var grid = ink.grid,
      value = grid.value,
      keep = grid.keep,
      stack = grid.stack,
      stride = grid.stride,
      count = 0;
    var points = ink.points;
    function visit(n) {
      if (!keep[n] && value[n] > EDGE) {
        keep[n] = 1;
        stack[count++] = n;
      }
    }
    keep.fill(0);
    for (var i = points.length - 1; i >= 0; i--) {
      var column = Math.min(
        grid.columns - 1,
        Math.max(1, Math.round((points[i].x - grid.origin) / CELL)),
      );
      var row = Math.min(
        grid.rows - 1,
        Math.max(1, Math.round((points[i].y - grid.origin) / CELL)),
      );
      visit(row * stride + column);
      while (count) {
        var n = stack[--count],
          x = n % stride;
        if (x > 0) visit(n - 1);
        if (x < grid.columns) visit(n + 1);
        if (n >= stride) visit(n - stride);
        if (n + stride < grid.size) visit(n + stride);
      }
    }
    for (var k = 0; k < grid.size; k++) if (!keep[k] && value[k] > EDGE) value[k] = -1;
  }

  function traceOutline() {
    var grid = ink.grid,
      value = grid.value,
      stride = grid.stride,
      size = grid.size,
      linkA = grid.linkA,
      linkB = grid.linkB,
      seen = grid.seen,
      path = '';
    function link(a, b) {
      if (linkA[a] < 0) linkA[a] = b;
      else linkB[a] = b;
      if (linkA[b] < 0) linkA[b] = a;
      else linkB[b] = a;
    }
    function locate(edge) {
      var vertical = edge >= size,
        n = vertical ? edge - size : edge,
        column = n % stride,
        row = (n - column) / stride;
      var part = (EDGE - value[n]) / (value[n + (vertical ? stride : 1)] - value[n]);
      return [
        (grid.origin + (column + (vertical ? 0 : part)) * CELL) * ink.scale,
        (grid.origin + (row + (vertical ? part : 0)) * CELL) * ink.scale,
      ];
    }
    function format(x, y) {
      return x.toFixed(1) + ',' + y.toFixed(1);
    }
    linkA.fill(-1);
    linkB.fill(-1);
    seen.fill(0);
    for (var row = 0; row < grid.rows; row++) {
      for (var column = 0; column < grid.columns; column++) {
        var n = row * stride + column;
        var shape =
          (value[n] > EDGE ? 1 : 0) |
          (value[n + 1] > EDGE ? 2 : 0) |
          (value[n + stride + 1] > EDGE ? 4 : 0) |
          (value[n + stride] > EDGE ? 8 : 0);
        var segments = SEGMENTS[shape];
        if (!segments.length) continue;
        var edges = [n, size + n + 1, n + stride, size + n];
        for (var s = 0; s < segments.length; s += 2)
          link(edges[segments[s]], edges[segments[s + 1]]);
      }
    }
    for (var start = 0; start < 2 * size; start++) {
      if (linkA[start] < 0 || seen[start]) continue;
      var loop = [start],
        previous = -1,
        edge = start;
      seen[start] = 1;
      while (true) {
        var next = linkA[edge] !== previous ? linkA[edge] : linkB[edge];
        if (next < 0 || seen[next]) break;
        seen[next] = 1;
        loop.push(next);
        previous = edge;
        edge = next;
      }
      if (loop.length < 4) continue;
      var corners = loop.map(locate),
        last = corners[corners.length - 1];
      path += 'M' + format((last[0] + corners[0][0]) / 2, (last[1] + corners[0][1]) / 2);
      for (var i = 0; i < corners.length; i++) {
        var a = corners[i],
          b = corners[(i + 1) % corners.length];
        path += 'Q' + format(a[0], a[1]) + ' ' + format((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      }
      path += 'Z';
    }
    return path;
  }

  function render() {
    if (!ink) return;
    var now = performance.now();
    if (now - ink.moved > IDLE || now - ink.started > LIMIT)
      ink.flood += Math.min(50, now - ink.clock);
    ink.clock = now;
    buildField(now);
    if (!ink.grid.open) {
      finish();
      return;
    }
    var path = traceOutline();
    ink.layer.style.clipPath = path ? 'path(evenodd,"' + path + '")' : 'inset(50%)';
    requestAnimationFrame(render);
  }

  function begin(x, y) {
    if (ink || !wide.matches) return false;
    var next = (current + 1) % THEMES.length;
    if (still.matches) {
      current = next;
      paint(stage, current);
      return false;
    }
    var scale = Math.max(1, window.innerWidth / 640),
      width = window.innerWidth / scale,
      height = window.innerHeight / scale;
    var now = performance.now();
    ink = {
      theme: next,
      scale: scale,
      diagonal: Math.hypot(width, height),
      grid: createGrid(width, height),
      points: [],
      broken: false,
      flood: 0,
      started: now,
      moved: now,
      clock: now,
      layer: createLayer(next),
    };
    stage.classList.add('inking');
    addPoint(x, y);
    requestAnimationFrame(render);
    return true;
  }

  function finish() {
    if (!ink) return;
    current = ink.theme;
    paint(stage, current);
    ink.layer.remove();
    ink = null;
    requestAnimationFrame(function () {
      if (!ink) stage.classList.remove('inking');
    });
  }

  function onBackground(x, y) {
    var element = document.elementFromPoint(x, y);
    return !!element && !element.closest('#ph');
  }

  function leave() {
    armed = true;
    pointer = null;
    if (ink) ink.broken = true;
  }

  function move(x, y) {
    if (!wide.matches) return;
    var from = pointer;
    pointer = { x: x, y: y };
    if (!onBackground(x, y)) {
      armed = true;
    } else if (ink) {
      armed = false;
      addPoint(x, y, ink.broken);
      ink.broken = false;
    } else if (armed) {
      armed = false;
      from = from || pointer;
      if (begin(from.x, from.y)) addPoint(x, y);
    }
  }

  function touch(event) {
    move(event.touches[0].clientX, event.touches[0].clientY);
  }

  document.addEventListener('pointerdown', function (event) {
    if (
      event.pointerType === 'touch' ||
      event.button ||
      !wide.matches ||
      event.target.closest('button') ||
      !onBackground(event.clientX, event.clientY)
    )
      return;
    event.preventDefault();
    armed = false;
    begin(event.clientX, event.clientY);
  });
  document.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch') return;
    var samples = event.getCoalescedEvents ? event.getCoalescedEvents() : [];
    (samples.length ? samples : [event]).forEach(function (sample) {
      move(sample.clientX, sample.clientY);
    });
  });
  document.addEventListener('mouseout', function (event) {
    if (event.relatedTarget) return;
    if (ink && !ink.broken) addPoint(event.clientX, event.clientY);
    leave();
  });
  document.addEventListener(
    'touchstart',
    function (event) {
      leave();
      if (event.target.closest && event.target.closest('button')) armed = false;
      else touch(event);
    },
    { passive: true },
  );
  document.addEventListener('touchmove', touch, { passive: true });
  document.addEventListener('touchend', function (event) {
    var end = event.changedTouches && event.changedTouches[0];
    if (end && ink) move(end.clientX, end.clientY);
    leave();
  });
  document.addEventListener('touchcancel', leave);
  window.addEventListener('resize', function () {
    if (window.innerWidth !== width) finish();
    width = window.innerWidth;
  });

  paint(stage, current);
})();
