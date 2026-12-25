/* HTML 특수문자 엔티티 검색·복사표 — 카테고리 필터, 실시간 검색, 클릭 복사 */
(function () {
  "use strict";

  var ENTITIES = [
    { n: "lt", cp: 60, cat: "base", d: "보다 작음 기호 < (HTML 태그 시작과 겹쳐 반드시 엔티티로 표기)" },
    { n: "gt", cp: 62, cat: "base", d: "보다 큼 기호 >" },
    { n: "amp", cp: 38, cat: "base", d: "앰퍼샌드 & (엔티티 시작 문자라 반드시 &amp;amp;로 표기)" },
    { n: "quot", cp: 34, cat: "base", d: "큰따옴표 \" (속성값 안에서 사용)" },
    { n: "apos", cp: 39, cat: "base", d: "작은따옴표 ' (HTML5 표준 엔티티)" },
    { n: "nbsp", cp: 160, cat: "space", d: "줄바꿈 없는 공백 (단어 사이에서 줄이 바뀌지 않음)" },
    { n: "ensp", cp: 8194, cat: "space", d: "엔 공백 (1/2 글자 폭)" },
    { n: "emsp", cp: 8195, cat: "space", d: "엠 공백 (1 글자 폭)" },
    { n: "thinsp", cp: 8201, cat: "space", d: "얇은 공백 (thin space)" },
    { n: "zwnj", cp: 8204, cat: "space", d: "제로폭 비결합자 (폭 0, 결합 방지)" },
    { n: "zwj", cp: 8205, cat: "space", d: "제로폭 결합자 (폭 0, 앞뒤 연결)" },
    { n: "lrm", cp: 8206, cat: "space", d: "좌에서 우 표시 (쓰기 방향 제어)" },
    { n: "rlm", cp: 8207, cat: "space", d: "우에서 좌 표시 (쓰기 방향 제어)" },
    { n: "shy", cp: 173, cat: "space", d: "소프트 하이픈 (줄 끝에서만 하이픈으로 보임)" },
    { n: "laquo", cp: 171, cat: "punct", d: "왼쪽 겹화살괄호 «" },
    { n: "raquo", cp: 187, cat: "punct", d: "오른쪽 겹화살괄호 »" },
    { n: "lsquo", cp: 8216, cat: "punct", d: "왼쪽 작은따옴표 ‘" },
    { n: "rsquo", cp: 8217, cat: "punct", d: "오른쪽 작은따옴표 ’" },
    { n: "ldquo", cp: 8220, cat: "punct", d: "왼쪽 큰따옴표 “" },
    { n: "rdquo", cp: 8221, cat: "punct", d: "오른쪽 큰따옴표 ”" },
    { n: "sbquo", cp: 8218, cat: "punct", d: "낮은 왼쪽 작은따옴표 ‚" },
    { n: "bdquo", cp: 8222, cat: "punct", d: "낮은 오른쪽 큰따옴표 „" },
    { n: "ndash", cp: 8211, cat: "punct", d: "짧은 줄표 – (en dash)" },
    { n: "mdash", cp: 8212, cat: "punct", d: "긴 줄표 — (em dash)" },
    { n: "horbar", cp: 8213, cat: "punct", d: "수평 막대 ―" },
    { n: "hellip", cp: 8230, cat: "punct", d: "말줄임표 …" },
    { n: "bull", cp: 8226, cat: "punct", d: "글머리 기호 •" },
    { n: "dagger", cp: 8224, cat: "punct", d: "단검표 †" },
    { n: "Dagger", cp: 8225, cat: "punct", d: "겹단검표 ‡" },
    { n: "oline", cp: 8254, cat: "punct", d: "윗줄 ―" },
    { n: "iexcl", cp: 161, cat: "punct", d: "스페인어 느낌표 ¡" },
    { n: "iquest", cp: 191, cat: "punct", d: "스페인어 물음표 ¿" },
    { n: "frasl", cp: 8260, cat: "punct", d: "분수 슬래시 ⁄" },
    { n: "copy", cp: 169, cat: "mark", d: "저작권 기호 ©" },
    { n: "reg", cp: 174, cat: "mark", d: "등록상표 기호 ®" },
    { n: "trade", cp: 8482, cat: "mark", d: "상표 기호 ™" },
    { n: "deg", cp: 176, cat: "mark", d: "도(온도·각도) °" },
    { n: "middot", cp: 183, cat: "mark", d: "가운데 점 ·" },
    { n: "sect", cp: 167, cat: "mark", d: "절 표시 §" },
    { n: "para", cp: 182, cat: "mark", d: "문단 표시 ¶" },
    { n: "brvbar", cp: 166, cat: "mark", d: "끊어진 막대 ¦" },
    { n: "uml", cp: 168, cat: "mark", d: "분음 기호 ¨" },
    { n: "ordf", cp: 170, cat: "mark", d: "여성 서수 기호 ª" },
    { n: "ordm", cp: 186, cat: "mark", d: "남성 서수 기호 º" },
    { n: "macr", cp: 175, cat: "mark", d: "윗줄 강조 ¯" },
    { n: "acute", cp: 180, cat: "mark", d: "양음 부호 ´" },
    { n: "cedil", cp: 184, cat: "mark", d: "세디유 ¸" },
    { n: "loz", cp: 9674, cat: "mark", d: "마름모 ◊" },
    { n: "spades", cp: 9824, cat: "mark", d: "스페이드 ♠" },
    { n: "clubs", cp: 9827, cat: "mark", d: "클럽 ♣" },
    { n: "hearts", cp: 9829, cat: "mark", d: "하트 ♥" },
    { n: "diams", cp: 9830, cat: "mark", d: "다이아 ♦" },
    { n: "check", cp: 10003, cat: "mark", d: "체크 표시 ✓" },
    { n: "cross", cp: 10007, cat: "mark", d: "가위표 ✗" },
    { n: "star", cp: 9734, cat: "mark", d: "빈 별 ☆" },
    { n: "starf", cp: 9733, cat: "mark", d: "채운 별 ★" },
    { n: "cent", cp: 162, cat: "currency", d: "센트 ¢" },
    { n: "pound", cp: 163, cat: "currency", d: "파운드 £" },
    { n: "yen", cp: 165, cat: "currency", d: "엔·위안 ¥" },
    { n: "euro", cp: 8364, cat: "currency", d: "유로 €" },
    { n: "curren", cp: 164, cat: "currency", d: "통화 기호 ¤" },
    { n: "micro", cp: 181, cat: "unit", d: "마이크로 µ" },
    { n: "permil", cp: 8240, cat: "unit", d: "퍼밀 ‰" },
    { n: "plusmn", cp: 177, cat: "math", d: "플러스마이너스 ±" },
    { n: "times", cp: 215, cat: "math", d: "곱하기 ×" },
    { n: "divide", cp: 247, cat: "math", d: "나누기 ÷" },
    { n: "minus", cp: 8722, cat: "math", d: "빼기 − (진짜 마이너스 기호)" },
    { n: "lowast", cp: 8727, cat: "math", d: "별표 연산자 ∗" },
    { n: "radic", cp: 8730, cat: "math", d: "제곱근 √" },
    { n: "prop", cp: 8733, cat: "math", d: "비례 ∝" },
    { n: "infin", cp: 8734, cat: "math", d: "무한 ∞" },
    { n: "ang", cp: 8736, cat: "math", d: "각 ∠" },
    { n: "and", cp: 8743, cat: "math", d: "논리 AND ∧" },
    { n: "or", cp: 8744, cat: "math", d: "논리 OR ∨" },
    { n: "cap", cp: 8745, cat: "math", d: "교집합 ∩" },
    { n: "cup", cp: 8746, cat: "math", d: "합집합 ∪" },
    { n: "int", cp: 8747, cat: "math", d: "적분 ∫" },
    { n: "there4", cp: 8756, cat: "math", d: "그러므로 ∴" },
    { n: "sim", cp: 8764, cat: "math", d: "물결 화살표 ∼" },
    { n: "cong", cp: 8773, cat: "math", d: "합동 ≅" },
    { n: "asymp", cp: 8776, cat: "math", d: "거의 같음 ≈" },
    { n: "ne", cp: 8800, cat: "math", d: "같지 않음 ≠" },
    { n: "equiv", cp: 8801, cat: "math", d: "항등 ≡" },
    { n: "le", cp: 8804, cat: "math", d: "작거나 같음 ≤" },
    { n: "ge", cp: 8805, cat: "math", d: "크거나 같음 ≥" },
    { n: "sub", cp: 8834, cat: "math", d: "부분집합 ⊂" },
    { n: "sup", cp: 8835, cat: "math", d: "상위집합 ⊃" },
    { n: "nsub", cp: 8836, cat: "math", d: "부분집합 아님 ⊄" },
    { n: "sube", cp: 8838, cat: "math", d: "부분집합 또는 같음 ⊆" },
    { n: "supe", cp: 8839, cat: "math", d: "상위집합 또는 같음 ⊇" },
    { n: "oplus", cp: 8853, cat: "math", d: "원 합 ⊕" },
    { n: "otimes", cp: 8855, cat: "math", d: "원 곱 ⊗" },
    { n: "perp", cp: 8869, cat: "math", d: "수직 ⊥" },
    { n: "sdot", cp: 8901, cat: "math", d: "가운데 점 연산 ⋅" },
    { n: "prime", cp: 8242, cat: "math", d: "분 기호 ′" },
    { n: "Prime", cp: 8243, cat: "math", d: "초 기호 ″" },
    { n: "not", cp: 172, cat: "math", d: "논리 NOT ¬" },
    { n: "sup1", cp: 185, cat: "math", d: "위첨자 1 ¹" },
    { n: "sup2", cp: 178, cat: "math", d: "위첨자 2 ²" },
    { n: "sup3", cp: 179, cat: "math", d: "위첨자 3 ³" },
    { n: "frac14", cp: 188, cat: "math", d: "4분의 1 ¼" },
    { n: "frac12", cp: 189, cat: "math", d: "2분의 1 ½" },
    { n: "frac34", cp: 190, cat: "math", d: "4분의 3 ¾" },
    { n: "lceil", cp: 8968, cat: "math", d: "위쪽 왼쪽 괄호 ⌈" },
    { n: "rceil", cp: 8969, cat: "math", d: "위쪽 오른쪽 괄호 ⌉" },
    { n: "lfloor", cp: 8970, cat: "math", d: "아래쪽 왼쪽 괄호 ⌊" },
    { n: "rfloor", cp: 8971, cat: "math", d: "아래쪽 오른쪽 괄호 ⌋" },
    { n: "lang", cp: 10216, cat: "math", d: "꺾쇠 왼쪽 ⟨" },
    { n: "rang", cp: 10217, cat: "math", d: "꺾쇠 오른쪽 ⟩" },
    { n: "larr", cp: 8592, cat: "arrow", d: "왼쪽 화살표 ←" },
    { n: "uarr", cp: 8593, cat: "arrow", d: "위쪽 화살표 ↑" },
    { n: "rarr", cp: 8594, cat: "arrow", d: "오른쪽 화살표 →" },
    { n: "darr", cp: 8595, cat: "arrow", d: "아래쪽 화살표 ↓" },
    { n: "harr", cp: 8596, cat: "arrow", d: "양쪽 화살표 ↔" },
    { n: "crarr", cp: 8629, cat: "arrow", d: "줄바꿈 화살표 ↵" },
    { n: "map", cp: 8614, cat: "arrow", d: "좌우 대응 ↦" },
    { n: "lArr", cp: 8656, cat: "arrow", d: "왼쪽 이중 화살표 ⇐" },
    { n: "uArr", cp: 8657, cat: "arrow", d: "위쪽 이중 화살표 ⇑" },
    { n: "rArr", cp: 8658, cat: "arrow", d: "오른쪽 이중 화살표 ⇒" },
    { n: "dArr", cp: 8659, cat: "arrow", d: "아래쪽 이중 화살표 ⇓" },
    { n: "hArr", cp: 8660, cat: "arrow", d: "양쪽 이중 화살표 ⇔" }
  ];

  var CATS = [
    { id: "all", label: "전체" },
    { id: "base", label: "기본·따옴표" },
    { id: "space", label: "공백" },
    { id: "punct", label: "문장부호" },
    { id: "mark", label: "기호·저작권" },
    { id: "currency", label: "통화" },
    { id: "unit", label: "단위" },
    { id: "math", label: "수학·비교" },
    { id: "arrow", label: "화살표" }
  ];

  var QUICK = ["nbsp", "lt", "gt", "amp", "quot", "apos", "copy", "reg", "trade", "times", "divide", "deg", "plusmn", "middot", "ndash", "mdash", "hellip", "laquo", "raquo", "larr", "rarr", "harr", "hearts", "star", "starf", "check", "cross", "sect", "para", "bull", "euro", "yen", "pound", "cent", "ne", "le", "ge", "infin", "sup2"];

  function glyphOf(e) { return String.fromCodePoint(e.cp); }
  function entityOf(e) { return "&" + e.n + ";"; }
  function decOf(e) { return "&#" + e.cp + ";"; }
  function hexOf(e) { return "&#x" + e.cp.toString(16).toUpperCase() + ";"; }
  function displayGlyph(e) { return e.cat === "space" ? "␣" : glyphOf(e); }

  var state = { cat: "all", query: "" };
  var byName = {};
  ENTITIES.forEach(function (e) { byName[e.n] = e; });

  function copyValue(btn, value, message) {
    Clip.copyText(value).then(function (ok) {
      if (ok) {
        btn.classList.add("copied");
        Clip.showToast(message);
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () { btn.classList.remove("copied"); }, 1300);
      } else {
        Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
      }
    });
  }

  function renderQuick() {
    var box = document.getElementById("entQuick");
    if (!box) return;
    QUICK.forEach(function (name) {
      var e = byName[name];
      if (!e) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ent-quick";
      btn.setAttribute("data-entity", entityOf(e));
      var g = document.createElement("span");
      g.className = "eq-glyph";
      g.textContent = glyphOf(e);
      var n = document.createElement("span");
      n.className = "eq-name";
      n.textContent = entityOf(e);
      var d = document.createElement("span");
      d.className = "eq-desc";
      d.textContent = e.d.split(" (")[0];
      btn.appendChild(g); btn.appendChild(n); btn.appendChild(d);
      btn.addEventListener("click", function () {
        copyValue(btn, entityOf(e), "복사했습니다: " + entityOf(e));
      });
      box.appendChild(btn);
    });
  }

  function renderCats() {
    var box = document.getElementById("entCats");
    if (!box) return;
    CATS.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill";
      btn.setAttribute("data-cat", c.id);
      btn.setAttribute("aria-pressed", c.id === state.cat ? "true" : "false");
      var n = c.id === "all" ? ENTITIES.length : ENTITIES.filter(function (e) { return e.cat === c.id; }).length;
      btn.textContent = c.label + " (" + n + ")";
      btn.addEventListener("click", function () {
        state.cat = c.id;
        box.querySelectorAll(".cat-pill").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderTable();
      });
      box.appendChild(btn);
    });
  }

  function makeCell(className, value, shown) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-cell " + className;
    btn.setAttribute("data-copy", value);
    btn.setAttribute("title", "클릭해서 복사: " + shown);
    btn.textContent = shown;
    btn.addEventListener("click", function () {
      copyValue(btn, value, "복사했습니다: " + shown);
    });
    return btn;
  }

  function renderTable() {
    var body = document.getElementById("entBody");
    var count = document.getElementById("entCount");
    var empty = document.getElementById("entEmpty");
    if (!body) return;
    var q = state.query.toLowerCase();
    var list = ENTITIES.filter(function (e) {
      if (state.cat !== "all" && e.cat !== state.cat) return false;
      if (!q) return true;
      var hay = [e.n, entityOf(e), decOf(e), hexOf(e), "U+" + e.cp.toString(16).toUpperCase(), e.d, glyphOf(e)].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    body.innerHTML = "";
    list.forEach(function (e) {
      var tr = document.createElement("tr");
      tr.setAttribute("data-entity", e.n);
      var tdGlyph = document.createElement("td");
      tdGlyph.appendChild(makeCell("glyph-cell", glyphOf(e), displayGlyph(e)));
      var tdName = document.createElement("td");
      tdName.className = "mono";
      tdName.textContent = e.n;
      var tdEnt = document.createElement("td");
      tdEnt.appendChild(makeCell("mono", entityOf(e), entityOf(e)));
      var tdDec = document.createElement("td");
      tdDec.appendChild(makeCell("mono", decOf(e), decOf(e)));
      var tdHex = document.createElement("td");
      tdHex.appendChild(makeCell("mono", hexOf(e), hexOf(e)));
      var tdDesc = document.createElement("td");
      tdDesc.className = "ent-desc";
      tdDesc.textContent = e.d;
      tr.appendChild(tdGlyph); tr.appendChild(tdName); tr.appendChild(tdEnt);
      tr.appendChild(tdDec); tr.appendChild(tdHex); tr.appendChild(tdDesc);
      body.appendChild(tr);
    });

    if (count) count.textContent = "전체 " + ENTITIES.length + "개 중 " + list.length + "개 표시";
    if (empty) empty.hidden = list.length !== 0;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var search = document.getElementById("entSearch");
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value.trim();
        renderTable();
      });
    }
    renderQuick();
    renderCats();
    renderTable();
  });
})();
