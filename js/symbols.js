/* 자주 쓰는 특수문자·기호 모음 — 검색, 복사 형식 전환, 클릭 복사 */
(function () {
  "use strict";

  var GROUPS = [
    {
      id: "circled",
      title: "원문자 · 괄호 문자",
      desc: "번호 매기기, 목록 강조에 자주 쓰는 원문자와 한글 자모 원문자입니다.",
      symbols: "⓪①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳⑴⑵⑶⑷⑸⑹⑺⑻⑼⑽⑾⑿⒀⒁⒂⒃⒄⒅⒆⒇⒈⒉⒊⒋⒌⒍⒎⒏⒐⒑⒒⒓⒔⒕⒖⒗⒘⒙⒚⒛㉠㉡㉢㉣㉤㉥㉦㉧㉨㉩㉪㉫㉬㉭㈀㈁㈂㈃㈄㈅㈆㈇㈈㈉㈊㈋㈌㈍㈎㈏㈐㈑㈒㈓㈔㈕㈖㈗㈘㈙㈚㈛"
    },
    {
      id: "roman",
      title: "로마 숫자",
      desc: "Ⅰ~Ⅿ 대문자와 ⅰ~ⅿ 소문자 로마 숫자입니다.",
      symbols: "ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩⅪⅫⅬⅭⅮⅯⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻⅼⅽⅾⅿ"
    },
    {
      id: "arrow",
      title: "화살표",
      desc: "방향 표시, 흐름도, 강조 문구에 쓰는 화살표 기호입니다.",
      symbols: "←↑→↓↔↕⇄⇅⇆⇇⇈⇉⇊⇐⇑⇒⇓⇔⇕↖↗↘↙↚↛↜↝↞↟↠↡↢↣↤↥↦↧↨↩↪↫↬↭↮↯↰↱↲↳↴↵↶↷↸↹↺↻⟵⟶⟷⟸⟹⟺⟻⟼⟽⟾⟿⬅⬆⬇⬈⬉⬊⬋⬌⬍➔➜➝➞➟➠➡➢➣➤➥➦➧➨➩➪➫➬➭➮➯➰➱➲➳➴➵➶➷➸➹➺➻➼➽➾"
    },
    {
      id: "math",
      title: "수학 · 연산 기호",
      desc: "계산식, 수식 정리, 리포트에 필요한 연산·집합·비교 기호입니다.",
      symbols: "+−×÷±∓≠≈≒≡≤≥∞√∛∜∑∏∫∬∭∮∂∆∇∈∉∋∌⊂⊃⊄⊅⊆⊇⊊⊋∪∩∧∨¬∀∃∄∅∴∵∠⊥∥∝∟⊤⊢⊨≪≫≲≳≺≻½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞°′″‱‰⁂⁄"
    },
    {
      id: "unit",
      title: "단위 · 과학 기호",
      desc: "온도, 길이, 무게, 부피 등 단위를 한 글자로 나타내는 기호입니다.",
      symbols: "℃℉㎎㎏㎕㎖㎗㎘㎜㎝㎞㎟㎠㎡㎢㎣㎤㎥㎦㎧㎨㎩㎪㎫㎬㎭㎮㎯㎰㎱㎲㎳㎴㎵㎶㎷㎸㎹㎺㎻㎼㎽㎾㎿㏀㏁㏂㏃㏄㏅㏆㏇㏈㏉㏊㏋㏌㏍㏎㏏㏐㏑㏒㏓㏔㏕㎀㎁㎂㎃㎄ÅΩμÅ℡№™©®℠"
    },
    {
      id: "mark",
      title: "체크 · 별표 · 기호",
      desc: "체크리스트, 별점, 주의 표시, 카드 문양 등에 쓰는 기호입니다.",
      symbols: "✓✔✗✘☐☑☒★☆✦✧✩✪✫✬✭✮✯✰✱✲✳✴✵✶✷✸✹✺✻✼✽✾✿❀❁❂❃❄❅❆❇❈❉❊❋✚✛✜✝✞✟✠✡♠♤♥♡♦♢♣♧♩♪♫♬♭♮♯⚠☎☏☀☁☂☃☄♻⚡⛔⏰⏳"
    },
    {
      id: "punct",
      title: "문장부호 · 괄호",
      desc: "따옴표, 낫표(「」), 전각 기호, 줄표 등 문장부호 모음입니다.",
      symbols: "「」『』（）【】《》〈〉〔〕〖〗〘〙〚〛“”‘’„‟‹›«»‐‑‒–—―․·•‥…‧†‡§¶※〜∼～！？＃＆＊＋－／：；＜＝＞＠［＼］＾＿｀｛｜｝￠"
    },
    {
      id: "currency",
      title: "통화 기호",
      desc: "원·달러·유로·엔화 등 주요 통화 기호입니다.",
      symbols: "₩$€£¥¢₹₽₺₴₪₫₱₦₡₲₵₸₼₾₿¤￦￥￡"
    }
  ];

  var MODES = {
    char: { label: "문자", build: function (sym) { return sym; } },
    html: { label: "HTML 엔티티", build: function (sym) { return "&#x" + sym.codePointAt(0).toString(16).toUpperCase() + ";"; } },
    unicode: { label: "유니코드", build: function (sym) { return "U+" + padHex(sym.codePointAt(0)); } }
  };

  var activeMode = "char";
  var query = "";
  var container = null;
  var emptyEl = null;

  function padHex(cp) {
    var s = cp.toString(16).toUpperCase();
    while (s.length < 4) s = "0" + s;
    return s;
  }

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function normalizeQuery(q) {
    q = (q || "").trim().toLowerCase();
    if (q.charAt(0) === "u" && q.charAt(1) === "+") q = q.slice(2);
    return q;
  }

  function symMatches(sym, q) {
    if (!q) return true;
    var code = padHex(sym.codePointAt(0)).toLowerCase();
    var htmlHex = "&#x" + code + ";";
    return sym.toLowerCase() === q ||
      code === q ||
      ("u+" + code) === ("u+" + q) ||
      htmlHex.indexOf(q) !== -1 ||
      code.indexOf(q) !== -1 && q.length >= 4;
  }

  function groupTitleMatches(group, q) {
    if (!q) return true;
    var title = group.title.toLowerCase().replace(/\s+/g, "");
    var plain = q.replace(/\s+/g, "");
    return title.indexOf(plain) !== -1 || group.id.indexOf(plain) !== -1;
  }

  function render() {
    if (!container) return;
    container.innerHTML = "";
    var q = normalizeQuery(query);
    var totalShown = 0;

    GROUPS.forEach(function (group) {
      var symbols = Array.from(group.symbols);
      var byTitle = groupTitleMatches(group, q);
      var shown = q ? (byTitle ? symbols : symbols.filter(function (s) { return symMatches(s, q); })) : symbols;
      if (!shown.length) return;
      totalShown += shown.length;

      var section = el("section", "sym-group");
      section.id = "group-" + group.id;
      var head = el("div", "sym-group-head");
      head.appendChild(el("h2", null, group.title));
      head.appendChild(el("span", "count", shown.length + "개 · 클릭해서 복사"));
      section.appendChild(head);

      var grid = el("div", "sym-grid");
      shown.forEach(function (sym) {
        var cp = sym.codePointAt(0);
        var btn = el("button", "sym-chip");
        btn.type = "button";
        btn.appendChild(el("span", "sym-glyph", sym));
        btn.appendChild(el("span", "sym-code", "U+" + padHex(cp)));
        btn.title = sym + " 복사 (U+" + padHex(cp) + ")";
        btn.setAttribute("aria-label", "기호 " + sym + " (U+" + padHex(cp) + ") 복사");

        btn.addEventListener("click", function () {
          var value = MODES[activeMode].build(sym);
          window.Clip.copyText(value).then(function (ok) {
            if (!ok) {
              window.Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
              return;
            }
            btn.classList.add("copied");
            clearTimeout(btn._t);
            btn._t = setTimeout(function () { btn.classList.remove("copied"); }, 900);
            window.Clip.showToast("복사했습니다: " + value + "  (U+" + padHex(cp) + ")");
          });
        });

        grid.appendChild(btn);
      });
      section.appendChild(grid);
      container.appendChild(section);
    });

    if (emptyEl) emptyEl.hidden = totalShown !== 0;
  }

  document.addEventListener("DOMContentLoaded", function () {
    container = document.getElementById("symContainer");
    emptyEl = document.getElementById("symEmpty");
    if (!container) return;

    var search = document.getElementById("symSearch");
    if (search) {
      search.addEventListener("input", function () {
        query = search.value;
        render();
      });
    }

    var modeBtns = Array.prototype.slice.call(document.querySelectorAll(".mode-btn"));
    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeMode = btn.getAttribute("data-mode");
        modeBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        render();
      });
    });

    render();
  });
})();
