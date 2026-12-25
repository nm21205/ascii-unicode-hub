/* 아스키·유니코드 실시간 변환기 */
(function () {
  "use strict";

  var MAX_CHARS = 100;

  /* ---------- 공통 도우미 ---------- */
  function pad(num, width) {
    var s = num.toString(16).toUpperCase();
    while (s.length < width) s = "0" + s;
    return s;
  }
  function padBinary(cp) {
    var s = cp.toString(2);
    var width = cp <= 0xff ? 8 : Math.ceil(s.length / 8) * 8;
    while (s.length < width) s = "0" + s;
    return s;
  }
  function utf8Bytes(ch) {
    var encoder = new TextEncoder();
    return Array.prototype.slice.call(encoder.encode(ch));
  }
  function toHexBytes(bytes) {
    return bytes.map(function (b) { return pad(b, 2); }).join(" ");
  }
  function percentEncode(ch) {
    return utf8Bytes(ch).map(function (b) { return "%" + pad(b, 2); }).join("");
  }
  function unicodeTag(cp) {
    return "U+" + pad(cp, 4);
  }
  function isControl(cp) {
    return cp < 0x20 || cp === 0x7f;
  }
  function controlName(cp) {
    return cp === 0x7f ? "DEL" : "CTRL";
  }
  function displayGlyph(cp, ch) {
    if (cp === 0x20) return "공백";
    if (isControl(cp)) return controlName(cp);
    return ch;
  }

  /* ---------- 문자 → 코드 ---------- */
  function buildFormats(cp, ch) {
    var hex = pad(cp, 4);
    var cssHex = cp > 0xffff ? pad(cp, 6) : pad(cp, 4);
    return [
      { label: "10진수", value: String(cp) },
      { label: "16진수", value: "0x" + cp.toString(16).toUpperCase() },
      { label: "8진수", value: "0o" + cp.toString(8) },
      { label: "2진수", value: "0b" + padBinary(cp) },
      { label: "유니코드", value: "U+" + hex },
      { label: "JS 이스케이프", value: cp > 0xffff ? "\\u{" + cp.toString(16).toUpperCase() + "}" : "\\u" + hex },
      { label: "CSS 이스케이프", value: "\\" + cssHex },
      { label: "HTML (10진)", value: "&#" + cp + ";" },
      { label: "HTML (16진)", value: "&#x" + cp.toString(16).toUpperCase() + ";" },
      { label: "URL 인코딩", value: percentEncode(ch) },
      { label: "UTF-8 바이트", value: toHexBytes(utf8Bytes(ch)) }
    ];
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildCharCard(ch) {
    var cp = ch.codePointAt(0);
    var card = el("article", "char-card");

    var head = el("div", "char-card-head");
    var glyph = el("div", "glyph-box", displayGlyph(cp, ch));
    glyph.setAttribute("aria-hidden", "true");
    if (cp === 0x20) glyph.classList.add("space-glyph");
    if (isControl(cp)) glyph.style.fontSize = ".82rem";
    head.appendChild(glyph);

    var meta = el("div", "char-meta");
    var title;
    if (cp === 0x20) title = "문자 '공백'(스페이스)";
    else if (isControl(cp)) title = "제어 문자 (코드 " + cp + ")";
    else title = "문자 '" + ch + "'";
    meta.appendChild(el("div", "char-title", title));
    meta.appendChild(el("div", "char-sub", unicodeTag(cp) + " · 10진수 " + cp + " · UTF-8 " + utf8Bytes(ch).length + "바이트"));
    head.appendChild(meta);
    card.appendChild(head);

    var list = el("div", "code-list");
    var formats = buildFormats(cp, ch);
    formats.forEach(function (f) {
      var row = el("div", "code-row");
      row.appendChild(el("span", "code-label", f.label));
      var val = el("span", "code-value", f.value);
      row.appendChild(val);
      var btn = window.Clip.makeCopyButton(f.value, f.label + " 값 복사: " + f.value);
      row.appendChild(btn);
      list.appendChild(row);
    });
    card.appendChild(list);
    return card;
  }

  function renderCharToCode(raw) {
    var results = document.getElementById("charResults");
    var summary = document.getElementById("stringSummary");
    var countEl = document.getElementById("charCount");
    if (!results || !summary) return;

    results.innerHTML = "";
    summary.innerHTML = "";
    summary.hidden = true;

    var chars = raw ? Array.from(raw) : [];
    if (countEl) {
      countEl.textContent = chars.length
        ? "글자 수: " + chars.length + "자"
        : "글자를 입력하면 바로 변환됩니다.";
    }

    if (!chars.length) {
      var note = el("div", "empty-note", "변환할 문자를 입력하세요. 예: 3, A, 가, @, 😀");
      results.appendChild(note);
      return;
    }

    var truncated = chars.length > MAX_CHARS;
    var shown = truncated ? chars.slice(0, MAX_CHARS) : chars;

    /* 두 글자 이상이면 문자열 전체 변환 요약을 보여 줍니다 */
    if (shown.length > 1) {
      summary.hidden = false;
      summary.appendChild(el("h3", null, "문자열 전체 변환 (" + shown.length + "자" + (truncated ? " 중 앞 " + MAX_CHARS + "자" : "") + ")"));
      var rows = el("div", "summary-rows");
      var whole = shown.join("");
      var cps = shown.map(function (c) { return c.codePointAt(0); });
      var allBytes = utf8Bytes(whole);

      var items = [
        { label: "유니코드 시퀀스", value: cps.map(unicodeTag).join(" ") },
        { label: "UTF-8 바이트 전체", value: toHexBytes(allBytes) + " (" + allBytes.length + "바이트)" },
        { label: "URL 인코딩(전체 %XX)", value: percentEncode(whole) },
        { label: "URL 인코딩(표준)", value: encodeURIComponent(whole) },
        { label: "HTML 엔티티 전체", value: cps.map(function (c) { return "&#" + c + ";"; }).join("") },
        { label: "JS 이스케이프 전체", value: cps.map(function (c) { return c > 0xffff ? "\\u{" + c.toString(16).toUpperCase() + "}" : "\\u" + pad(c, 4); }).join("") }
      ];
      items.forEach(function (it) {
        var row = el("div", "summary-row");
        row.appendChild(el("span", "label", it.label));
        row.appendChild(el("span", "val", it.value));
        row.appendChild(window.Clip.makeCopyButton(it.value, it.label + " 복사"));
        rows.appendChild(row);
      });
      summary.appendChild(rows);
    }

    var grid = el("div", "char-grid" + (shown.length === 1 ? " single" : ""));
    shown.forEach(function (c) {
      grid.appendChild(buildCharCard(c));
    });
    results.appendChild(grid);

    if (truncated) {
      results.appendChild(el("div", "empty-note", "입력이 길어 앞 " + MAX_CHARS + "자만 변환했습니다. (전체 " + chars.length + "자)"));
    }
  }

  /* ---------- 코드 → 문자 ---------- */
  var NAMED_ENTITIES = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00A0",
    copy: "©", reg: "®", trade: "™", hellip: "…", mdash: "—", ndash: "–",
    lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", times: "×", divide: "÷",
    deg: "°", middot: "·", laquo: "«", raquo: "»", larr: "←", rarr: "→",
    uarr: "↑", darr: "↓", bull: "•", sect: "§", para: "¶", euro: "€", pound: "£", yen: "¥"
  };

  var SIMPLE_ESCAPES = {
    n: "\n", r: "\r", t: "\t", b: "\b", f: "\f", v: "\v", "0": "\u0000",
    "\\": "\\", "'": "'", '"': '"'
  };

  var ENTITY_ONE = /^(&#x?[0-9a-fA-F]+;|&[a-zA-Z][a-zA-Z0-9]*;)$/;
  var ENTITY_ANY = /&#x?[0-9a-fA-F]+;|&[a-zA-Z][a-zA-Z0-9]*;/g;

  function tokenizeInput(raw) {
    var t = raw.trim();
    if (!t) return [];
    /* 붙여 쓴 HTML 엔티티: &#51;&#x33; */
    if (/^(&#x?[0-9a-fA-F]+;|&[a-zA-Z][a-zA-Z0-9]*;)+$/.test(t)) {
      return t.match(ENTITY_ANY);
    }
    /* 붙여 쓴 \uXXXX / \u{...} */
    if (/^(\\u(\{[0-9a-fA-F]+\}|[0-9a-fA-F]{4}))+$/.test(t)) {
      return t.match(/\\u(\{[0-9a-fA-F]+\}|[0-9a-fA-F]{4})/g);
    }
    /* 붙여 쓴 \xNN */
    if (/^(\\x[0-9a-fA-F]{2})+$/.test(t)) {
      return t.match(/\\x[0-9a-fA-F]{2}/g);
    }
    /* 공백·쉼표·세미콜론으로 구분된 여러 코드 */
    if (/[\s,;]+/.test(t)) {
      var out = [];
      t.split(/[\s,]+/).filter(Boolean).forEach(function (p) {
        if (p.indexOf(";") !== -1 && !ENTITY_ONE.test(p)) {
          p.split(";").filter(Boolean).forEach(function (x) { out.push(x); });
        } else {
          out.push(p);
        }
      });
      return out;
    }
    return [t];
  }

  function validCp(cp) {
    return Number.isInteger(cp) && cp >= 0 && cp <= 0x10ffff;
  }

  /* 한 토큰을 해석합니다. {ok, str, cp, format, error} 반환 */
  function decodeToken(tok) {
    var m;

    /* U+0033 */
    if ((m = tok.match(/^[Uu]\+([0-9A-Fa-f]{1,6})$/))) {
      return fromCp(parseInt(m[1], 16), "유니코드 표기 (U+XXXX)");
    }
    /* \u{1F600} */
    if ((m = tok.match(/^\\u\{([0-9A-Fa-f]{1,6})\}$/))) {
      return fromCp(parseInt(m[1], 16), "JS 유니코드 이스케이프 (\\u{...})");
    }
    /* \u0033 */
    if ((m = tok.match(/^\\u([0-9A-Fa-f]{4})$/))) {
      return fromCp(parseInt(m[1], 16), "JS 유니코드 이스케이프 (\\uXXXX)");
    }
    /* \x33 */
    if ((m = tok.match(/^\\x([0-9A-Fa-f]{2})$/))) {
      return fromCp(parseInt(m[1], 16), "16진 이스케이프 (\\xNN)");
    }
    /* \n \t \\ 등 간단한 이스케이프 */
    if (tok.length === 2 && tok.charAt(0) === "\\" && Object.prototype.hasOwnProperty.call(SIMPLE_ESCAPES, tok.charAt(1))) {
      var ch = SIMPLE_ESCAPES[tok.charAt(1)];
      var cp = ch.codePointAt(0);
      return { ok: true, str: ch, cp: cp, format: "이스케이프 문자 (" + tok + ")" };
    }
    /* CSS 이스케이프 \0033 (\ + 16진수 1~6자리) */
    if ((m = tok.match(/^\\([0-9A-Fa-f]{1,6})$/))) {
      return fromCp(parseInt(m[1], 16), "CSS 이스케이프 (\\XXXX)");
    }
    /* HTML 10진 엔티티 */
    if ((m = tok.match(/^&#([0-9]+);$/))) {
      return fromCp(parseInt(m[1], 10), "HTML 10진 엔티티 (&#..;)");
    }
    /* HTML 16진 엔티티 */
    if ((m = tok.match(/^&#[xX]([0-9A-Fa-f]+);$/))) {
      return fromCp(parseInt(m[1], 16), "HTML 16진 엔티티 (&#x..;)");
    }
    /* HTML 명명 엔티티 */
    if ((m = tok.match(/^&([a-zA-Z][a-zA-Z0-9]*);$/))) {
      var name = m[1];
      if (Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name)) {
        var val = NAMED_ENTITIES[name];
        return { ok: true, str: val, cp: val.codePointAt(0), format: "HTML 명명 엔티티 (&" + name + ";)" };
      }
      return { ok: false, error: "지원하지 않는 HTML 명명 엔티티입니다: " + tok };
    }
    /* URL 인코딩 %33, %EA%B0%80 */
    if ((m = tok.match(/^(%[0-9A-Fa-f]{2})+$/))) {
      var bytes = [];
      var parts = tok.match(/%[0-9A-Fa-f]{2}/g);
      for (var i = 0; i < parts.length; i++) bytes.push(parseInt(parts[i].slice(1), 16));
      try {
        var decoder = new TextDecoder("utf-8", { fatal: true });
        var decoded = decoder.decode(new Uint8Array(bytes));
        return {
          ok: true,
          str: decoded,
          cp: decoded.codePointAt(0),
          multi: Array.from(decoded),
          format: "URL 인코딩 / UTF-8 (" + bytes.length + "바이트)"
        };
      } catch (e) {
        return { ok: false, error: "UTF-8로 해석할 수 없는 바이트입니다: " + tok };
      }
    }
    /* 0x33 */
    if ((m = tok.match(/^0[xX]([0-9A-Fa-f]+)$/))) {
      return fromCp(parseInt(m[1], 16), "16진수 (0x)");
    }
    /* 0b110011 */
    if ((m = tok.match(/^0[bB]([01]+)$/))) {
      return fromCp(parseInt(m[1], 2), "2진수 (0b)");
    }
    /* 0o63 */
    if ((m = tok.match(/^0[oO]([0-7]+)$/))) {
      return fromCp(parseInt(m[1], 8), "8진수 (0o)");
    }
    /* 51 */
    if ((m = tok.match(/^([0-9]+)$/))) {
      return fromCp(parseInt(m[1], 10), "10진수");
    }
    return {
      ok: false,
      error: "인식할 수 없는 형식입니다. 예: 51, 0x33, U+0033, \\u0033, \\0033, %33, &#51;"
    };
  }

  function fromCp(cp, format) {
    if (!validCp(cp)) {
      return { ok: false, error: "유효한 유니코드 코드 포인트 범위(0 ~ 10FFFF)를 벗어났습니다." };
    }
    if (cp >= 0xd800 && cp <= 0xdfff) {
      /* 서로게이트는 호출부에서 짝을 맞춥니다 */
      return { ok: true, surrogate: true, cp: cp, format: format };
    }
    var ch = String.fromCodePoint(cp);
    return { ok: true, str: ch, cp: cp, format: format };
  }

  function decodeAll(raw) {
    var tokens = tokenizeInput(raw);
    var out = [];
    var pendingHigh = null;

    /* 16진 바이트 묶음 휴리스틱: 48 65 6C 6C 6F → Hello, EA B0 80 → 가 */
    if (tokens.length > 0 &&
        tokens.every(function (t) { return /^[0-9A-Fa-f]{2}$/.test(t); }) &&
        tokens.some(function (t) { return /[A-Fa-f]/.test(t); })) {
      var byteArr = tokens.map(function (t) { return parseInt(t, 16); });
      try {
        var dec = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(byteArr));
        return [{ raw: tokens.join(" "), ok: true, str: dec, cp: dec.codePointAt(0), format: "16진 바이트 → UTF-8 (" + byteArr.length + "바이트)" }];
      } catch (e) {
        return tokens.map(function (t) {
          var r = decodeToken("0x" + t);
          if (r.ok) return { raw: t, ok: true, str: r.str, cp: r.cp, format: "16진 바이트 (단일 바이트)" };
          return { raw: t, ok: false, error: r.error };
        });
      }
    }

    function flushPending() {
      if (pendingHigh) {
        out.push({ raw: pendingHigh.raw, ok: false, error: "단독으로 쓰인 상위 서로게이트(0xD800~0xDBFF)는 문자로 변환할 수 없습니다." });
        pendingHigh = null;
      }
    }

    tokens.forEach(function (tok) {
      var r = decodeToken(tok);
      if (r.ok && r.surrogate) {
        if (r.cp >= 0xd800 && r.cp <= 0xdbff) {
          flushPending();
          pendingHigh = { raw: tok, cp: r.cp, format: r.format };
          return;
        }
        if (r.cp >= 0xdc00 && r.cp <= 0xdfff) {
          if (pendingHigh) {
            var combined = 0x10000 + ((pendingHigh.cp - 0xd800) << 10) + (r.cp - 0xdc00);
            var str = String.fromCodePoint(combined);
            out.push({
              raw: pendingHigh.raw + " " + tok,
              ok: true, str: str, cp: combined,
              format: pendingHigh.format
            });
            pendingHigh = null;
          } else {
            r.ok = false;
            r.error = "단독으로 쓰인 하위 서로게이트(0xDC00~0xDFFF)는 문자로 변환할 수 없습니다.";
            out.push({ raw: tok, ok: false, error: r.error });
          }
          return;
        }
      }
      flushPending();
      if (r.ok) {
        out.push({ raw: tok, ok: true, str: r.str, cp: r.cp, multi: r.multi, format: r.format });
      } else {
        out.push({ raw: tok, ok: false, error: r.error });
      }
    });
    flushPending();
    return out;
  }

  function describe(str, cp) {
    var list = Array.from(str);
    if (list.length > 1) {
      return list.map(function (c) { return "'" + c + "' (" + unicodeTag(c.codePointAt(0)) + ")"; }).join(" ");
    }
    if (cp === 0x20) return "공백 (U+0020)";
    if (isControl(cp)) return "제어 문자 (U+" + pad(cp, 4) + ")";
    return "'" + str + "' (" + unicodeTag(cp) + ")";
  }

  function visibleGlyph(str, cp) {
    if (str === "\n") return "\\n";
    if (str === "\r") return "\\r";
    if (str === "\t") return "\\t";
    if (cp === 0x20) return "공백";
    if (cp < 0x20 || cp === 0x7f) return "\\x" + pad(cp, 2);
    return str;
  }

  function renderCodeToChar(raw) {
    var outBox = document.getElementById("decodedOutput");
    var tokenList = document.getElementById("tokenList");
    var copyHolder = document.getElementById("decodedCopyHolder");
    if (!outBox || !tokenList) return;

    tokenList.innerHTML = "";
    if (copyHolder) copyHolder.innerHTML = "";

    var tokens = decodeAll(raw);
    if (!tokens.length) {
      outBox.innerHTML = '<span class="placeholder">변환할 코드를 입력하세요. 예: 51 → 3, U+AC00 → 가</span>';
      return;
    }

    var output = tokens.filter(function (t) { return t.ok; }).map(function (t) { return t.str; }).join("");
    outBox.textContent = output;

    if (output && copyHolder) {
      copyHolder.appendChild(window.Clip.makeCopyButton(output, "변환된 문자 복사: " + output));
    }
    if (!output) {
      outBox.innerHTML = '<span class="placeholder">해석할 수 있는 코드가 없습니다. 아래 안내를 확인하세요.</span>';
    }

    tokens.forEach(function (t) {
      var item = el("div", "token-item" + (t.ok ? "" : " error"));
      item.appendChild(el("span", "tok", t.raw));
      if (t.ok) {
        item.appendChild(el("span", "arrow", "→"));
        item.appendChild(el("span", "out-glyph", visibleGlyph(t.str, t.cp)));
        item.appendChild(el("span", "out-desc", t.format + " · " + describe(t.str, t.cp)));
      } else {
        item.appendChild(el("span", "arrow", "→"));
        item.appendChild(el("span", "out-desc", t.error));
      }
      tokenList.appendChild(item);
    });
  }

  /* ---------- 초기화 ---------- */
  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab-btn[role="tab"]'));
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          var selected = t === tab;
          t.setAttribute("aria-selected", selected ? "true" : "false");
          t.tabIndex = selected ? 0 : -1;
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !selected;
        });
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var idx = tabs.indexOf(tab);
        var next = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        next.click();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTabs();

    var charInput = document.getElementById("charInput");
    var charClear = document.getElementById("charClear");
    var codeInput = document.getElementById("codeInput");
    var codeClear = document.getElementById("codeClear");

    if (charInput) {
      var onChar = function () { renderCharToCode(charInput.value); };
      charInput.addEventListener("input", onChar);
      if (charClear) {
        charClear.addEventListener("click", function () {
          charInput.value = "";
          charInput.focus();
          onChar();
        });
      }
      document.querySelectorAll("[data-char]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          charInput.value = chip.getAttribute("data-char");
          charInput.focus();
          onChar();
        });
      });
      renderCharToCode(charInput.value);
    }

    if (codeInput) {
      var onCode = function () { renderCodeToChar(codeInput.value); };
      codeInput.addEventListener("input", onCode);
      if (codeClear) {
        codeClear.addEventListener("click", function () {
          codeInput.value = "";
          codeInput.focus();
          onCode();
        });
      }
      document.querySelectorAll("[data-code]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          codeInput.value = chip.getAttribute("data-code");
          codeInput.focus();
          onCode();
        });
      });
      renderCodeToChar(codeInput.value);
    }
  });
})();
