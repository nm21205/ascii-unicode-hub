/* 공백문자 · 투명 닉네임 원클릭 복사기 — 복사, 개수 복사, 상황별 세트, 붙여넣기 검사, 화살표/이모지 복사 */
(function () {
  "use strict";

  var BLANKS = [
    { ch: "\u3164", name: "한글 채움 문자", code: "U+3164", short: "채움", counts: [1, 5, 10],
      desc: "카카오톡·인스타그램 프로필의 '투명 닉네임'에 가장 많이 쓰는 빈칸 문자입니다. 화면에는 공백처럼 보이지만 실제 글자로 인식됩니다." },
    { ch: "\u2800", name: "점자 공백", code: "U+2800", short: "점자", counts: [1, 5, 10],
      desc: "인스타그램 캡션에서 빈 줄을 유지할 때 가장 많이 쓰는 공백입니다. 눈에 보이지 않으면서 '내용이 있는 줄'로 처리됩니다." },
    { ch: "\u200B", name: "제로폭 공백 (ZWSP)", code: "U+200B", short: "ZWS", counts: [1, 5, 10],
      desc: "폭이 0인 공백입니다. 글자 사이에 넣어 시각적인 간격 없이 단어를 분리하거나, 빈 값처럼 보이는 문자열을 만들 때 씁니다." },
    { ch: "\uFFA0", name: "반각 한글 채움 문자", code: "U+FFA0", short: "반각", counts: [1, 5, 10],
      desc: "한글 채움 문자의 반각(절반 폭) 버전입니다. 폭이 좁은 빈칸이 필요할 때 대안으로 씁니다." },
    { ch: "\u00A0", name: "줄바꿈 없는 공백 (NBSP)", code: "U+00A0", short: "NBSP", counts: [1, 5, 10],
      desc: "HTML·문서에서 단어 사이가 줄바꿈으로 끊기지 않게 하는 공백입니다. 일부 게시판·검색에서는 일반 공백으로 자동 변환됩니다." },
    { ch: "\u3000", name: "전각 공백", code: "U+3000", short: "전각", counts: [1, 3, 10],
      desc: "한글 한 글자 폭만큼 넓은 공백입니다. 제목 정렬이나 닉네임 앞뒤 여백을 만들 때 씁니다." },
    { ch: "\u2003", name: "엠 공백 (em space)", code: "U+2003", short: "em", counts: [1, 3],
      desc: "영문 대문자 M 폭의 공백입니다. 문단 첫 줄 들여쓰기처럼 넓은 빈칸을 만들 때 씁니다." },
    { ch: "\u2002", name: "엔 공백 (en space)", code: "U+2002", short: "en", counts: [1, 3],
      desc: "영문 대문자 N 폭의 공백으로 엠 공백의 절반 정도입니다." },
    { ch: "\u2009", name: "씬 스페이스 (thin space)", code: "U+2009", short: "thin", counts: [1, 3],
      desc: "얇은 공백입니다. 숫자와 단위 사이, 기호 앞뒤를 살짝 띄울 때 씁니다." },
    { ch: "\u200C", name: "제로폭 비결합자 (ZWNJ)", code: "U+200C", short: "ZWNJ", counts: [1],
      desc: "보이지 않으면서 앞뒤 글자가 결합되지 않게 막는 문자입니다. 아랍어·인도어 조판에서 주로 씁니다." },
    { ch: "\u200D", name: "제로폭 결합자 (ZWJ)", code: "U+200D", short: "ZWJ", counts: [1],
      desc: "보이지 않으면서 앞뒤 글자를 이어 붙이는 문자입니다. 이모지 조합(예: 가족 이모지)에 쓰입니다." },
    { ch: "\uFEFF", name: "BOM (파일 맨 앞 표시)", code: "U+FEFF", short: "BOM", counts: [1],
      desc: "UTF-8 파일 맨 앞에 붙는 바이트 순서 표시입니다. 엑셀 CSV 한글 깨짐을 막을 때 쓰는 문자이기도 합니다." },
    { ch: "\u00AD", name: "소프트 하이픈 (SHY)", code: "U+00AD", short: "SHY", counts: [1],
      desc: "줄 끝에서 단어가 나뉠 때만 하이픈으로 보이는 숨은 문자입니다." }
  ];

  var PRESETS = [
    { title: "인스타 줄바꿈용 점자 공백 1줄", text: "\u2800",
      desc: "인스타 캡션에서 Enter를 두 번 눌러도 빈 줄이 사라질 때, 빈 줄 자리에 이 문자를 붙여 넣으면 줄바꿈이 유지됩니다." },
    { title: "인스타 빈 줄 3줄 (점자 공백)", text: "\u2800\n\u2800\n\u2800",
      desc: "캡션에서 3줄 정도를 띄우고 싶을 때 그대로 붙여 넣으세요." },
    { title: "인스타 캡션 줄바꿈 예시", text: "안녕하세요!\n\u2800\n오늘의 사진 📸\n\u2800\n#일상",
      desc: "빈 줄마다 점자 공백을 넣은 예시입니다. '안녕하세요!'와 문장 사이 빈 줄이 그대로 유지됩니다." },
    { title: "카톡 프로필 투명 닉네임 (한 글자)", text: "\u3164",
      desc: "카카오톡 프로필 이름에 공백만 입력할 수 없을 때 한글 채움 문자를 붙여 넣으면 빈 이름처럼 보입니다." },
    { title: "빈 이름 채우기 (10자)", text: "\u3164\u3164\u3164\u3164\u3164\u3164\u3164\u3164\u3164\u3164",
      desc: "닉네임이 비어 보이지 않도록 넉넉하게 채웁니다. 카페·커뮤니티 프로필 빈칸용으로도 씁니다." },
    { title: "앞뒤 여백 3칸", text: "\u3164\u3164\u3164",
      desc: "닉네임 앞이나 뒤에 붙여 이름이 가운데로 오도록 띄울 때 씁니다." },
    { title: "보이지 않는 구분자 (제로폭 5자)", text: "\u200B\u200B\u200B\u200B\u200B",
      desc: "눈에 전혀 보이지 않으면서 문자열을 비워 보이게 합니다. 게임·검색에서 인식되지 않을 수 있으니 확인 후 사용하세요." },
    { title: "전각 공백 3칸", text: "\u3000\u3000\u3000",
      desc: "한글 폭만큼 넓은 빈칸 3개입니다. 제목·서명 정렬에 씁니다." }
  ];

  var ARROWS = "→←↑↓↔↕⇒⇐⇔↗↘↙↖▶◀▲▼▷◁△▽↩↪⬅⬆⬇➡➔➜➝➞➟➠➤⟵⟶⟹⟸⇄⇅⇆⇧⇩⇦⇨★☆♥♡✓✔✗✘①②③※";
  var EMOJIS = "😀😃😄😁😆😅😂🤣😊😇🙂😉😍🥰😘😋😜🤪🤔😎🥺😢😭😤😡🥳😴🤗🙄😱👍👎👌✌️🤞👏🙌🙏💪👀❤️🧡💛💚💙💜🖤🤍💕💖💔🔥✨⭐🌟💫💥🎉🎊🎈🎁🎂🍀🌸🌹🌻🍓🍒☕🍺🍗🍕🏆🥇👑💰💸💎📌📢💬🚀🛒🎯💡⏰☀️🌙🌈🐶🐱🐰🐻🐥";

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }
  function utf8Hex(str) {
    if (typeof TextEncoder === "undefined") return "";
    var bytes = new TextEncoder().encode(str);
    var out = [];
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16).toUpperCase();
      if (h.length < 2) h = "0" + h;
      out.push(h);
    }
    return out.join(" ");
  }
  function htmlEntity(str) {
    var cp = str.codePointAt(0);
    return "&#x" + cp.toString(16).toUpperCase() + ";";
  }
  function flash(btn, message, removeAfter) {
    btn.classList.add("copied");
    if (message) Clip.showToast(message);
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () { btn.classList.remove("copied"); }, 1500);
  }
  function copyTo(btn, text, message) {
    Clip.copyText(text).then(function (ok) {
      if (ok) flash(btn, message);
      else Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
    });
  }

  function renderBlanks() {
    var grid = document.getElementById("blankGrid");
    if (!grid) return;
    BLANKS.forEach(function (b) {
      var card = document.createElement("div");
      card.className = "blank-card";
      card.setAttribute("data-code", b.code);

      var head = document.createElement("div");
      head.className = "blank-card-head";
      var glyph = document.createElement("span");
      glyph.className = "blank-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = b.short;
      var meta = document.createElement("div");
      var name = document.createElement("div");
      name.className = "blank-name";
      name.textContent = b.name;
      var code = document.createElement("div");
      code.className = "blank-code";
      code.textContent = b.code + " · UTF-8 " + utf8Hex(b.ch) + " · " + htmlEntity(b.ch);
      meta.appendChild(name);
      meta.appendChild(code);
      head.appendChild(glyph);
      head.appendChild(meta);

      var desc = document.createElement("p");
      desc.className = "blank-desc";
      desc.textContent = b.desc;

      var btns = document.createElement("div");
      btns.className = "blank-btns";
      b.counts.forEach(function (n) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn sm blank-copy-btn";
        btn.setAttribute("data-code", b.code);
        btn.setAttribute("data-count", String(n));
        btn.textContent = n === 1 ? "복사" : n + "개 복사";
        btn.addEventListener("click", function () {
          copyTo(btn, b.ch.repeat(n), b.name + (n > 1 ? " " + n + "개" : "") + "를 복사했습니다");
        });
        btns.appendChild(btn);
      });

      card.appendChild(head);
      card.appendChild(desc);
      card.appendChild(btns);
      grid.appendChild(card);
    });
  }

  function renderPresets() {
    var grid = document.getElementById("presetGrid");
    if (!grid) return;
    PRESETS.forEach(function (p) {
      var card = document.createElement("div");
      card.className = "preset-card";
      var h = document.createElement("h3");
      h.textContent = p.title;
      var preview = document.createElement("div");
      preview.className = "preset-preview";
      preview.textContent = p.text.replace(/\u3164/g, "[채움]").replace(/\u2800/g, "[점자]").replace(/\u200B/g, "[제로폭]").replace(/\u3000/g, "[전각]").replace(/\u00A0/g, "[NBSP]");
      var desc = document.createElement("p");
      desc.textContent = p.desc;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn primary preset-copy-btn";
      btn.textContent = "이 세트 복사";
      btn.addEventListener("click", function () {
        copyTo(btn, p.text, p.title + " 를 복사했습니다");
      });
      card.appendChild(h);
      card.appendChild(preview);
      card.appendChild(desc);
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  var SPECIAL_NAMES = {
    32: "일반 공백 (스페이스)",
    9: "탭 (TAB)",
    10: "줄바꿈 (LF)",
    13: "캐리지 리턴 (CR)",
    12288: "전각 공백"
  };
  var NAMED = {};
  BLANKS.forEach(function (b) { NAMED[b.ch] = b.name; });

  function describeChar(ch) {
    var cp = ch.codePointAt(0);
    if (NAMED[ch]) return { name: NAMED[ch], invisible: true };
    if (SPECIAL_NAMES[cp]) return { name: SPECIAL_NAMES[cp], invisible: true };
    if (/\s/.test(ch) || cp === 0xFE0F || cp === 0x200D) return { name: "보이지 않는 문자", invisible: true };
    if (cp >= 0x1F000) return { name: "이모지 (4바이트)", invisible: false };
    return { name: "일반 글자", invisible: false };
  }

  function inspect() {
    var input = document.getElementById("blankTest");
    var summary = document.getElementById("blankTestSummary");
    var list = document.getElementById("blankTestList");
    if (!input || !summary || !list) return;

    var value = input.value;
    var chars = Array.from ? Array.from(value) : value.split("");
    if (!chars.length) {
      summary.className = "test-summary muted";
      summary.textContent = "아래 칸에 위에서 복사한 문자를 붙여넣으면(또는 직접 입력하면) 어떤 문자가 몇 개 들어 있는지 바로 분석해 드립니다.";
      list.innerHTML = "";
      return;
    }

    var invisibleCount = 0;
    var visibleCount = 0;
    var rows = chars.slice(0, 60).map(function (ch, i) {
      var info = describeChar(ch);
      if (info.invisible) invisibleCount++; else visibleCount++;
      return { i: i + 1, ch: ch, cp: ch.codePointAt(0), name: info.name, invisible: info.invisible };
    });
    for (var j = 60; j < chars.length; j++) {
      var inf = describeChar(chars[j]);
      if (inf.invisible) invisibleCount++; else visibleCount++;
    }

    if (visibleCount === 0) {
      summary.className = "test-summary";
      summary.textContent = "✅ 공백·보이지 않는 문자만 " + chars.length + "자 들어 있습니다. 화면에는 빈칸으로 보여도 글자 수·바이트 수 검사에는 잡힙니다. (UTF-8 " + new TextEncoder().encode(value).length + "바이트)";
    } else {
      summary.className = "test-summary warn";
      summary.textContent = "공백·보이지 않는 문자 " + invisibleCount + "개, 일반 글자 " + visibleCount + "개 — 합계 " + chars.length + "자 (UTF-8 " + new TextEncoder().encode(value).length + "바이트)";
    }

    var wrap = document.createElement("div");
    wrap.className = "table-wrap";
    var table = document.createElement("table");
    table.className = "data-table ent-table";
    table.style.minWidth = "720px";
    var thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>#</th><th>문자</th><th>코드</th><th>이름</th><th>UTF-8 바이트</th><th>HTML 엔티티</th></tr>";
    var tbody = document.createElement("tbody");
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var glyph = r.invisible ? "␣" : r.ch;
      var cells = [
        String(r.i),
        glyph,
        pad4(r.cp),
        r.name,
        utf8Hex(r.ch),
        htmlEntity(r.ch)
      ];
      cells.forEach(function (txt, idx) {
        var td = document.createElement("td");
        if (idx === 1) td.className = "glyph-cell mono";
        else if (idx >= 2) td.className = "mono";
        td.textContent = txt;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(thead);
    table.appendChild(tbody);
    wrap.appendChild(table);
    list.innerHTML = "";
    list.appendChild(wrap);
    if (chars.length > 60) {
      var more = document.createElement("p");
      more.style.cssText = "margin:8px 2px 0;font-size:.84rem;color:var(--muted);";
      more.textContent = "처음 60자만 표시했습니다. (전체 " + chars.length + "자)";
      list.appendChild(more);
    }
  }

  function renderSymbolGrid(id, chars, label) {
    var grid = document.getElementById(id);
    if (!grid) return;
    Array.from(chars).forEach(function (ch) {
      if (ch === "\uFE0F") return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sym-chip";
      btn.setAttribute("aria-label", label + " " + ch + " 복사");
      btn.innerHTML = '<span class="sym-glyph"></span><span class="sym-code">' + pad4(ch.codePointAt(0)) + "</span>";
      btn.querySelector(".sym-glyph").textContent = ch;
      btn.addEventListener("click", function () {
        Clip.copyText(ch).then(function (ok) {
          if (ok) {
            btn.classList.add("copied");
            Clip.showToast("복사했습니다: " + ch + " (" + pad4(ch.codePointAt(0)) + ")");
            clearTimeout(btn._copyTimer);
            btn._copyTimer = setTimeout(function () { btn.classList.remove("copied"); }, 1200);
          }
        });
      });
      grid.appendChild(btn);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderBlanks();
    renderPresets();
    renderSymbolGrid("arrowGrid", ARROWS, "화살표");
    renderSymbolGrid("emojiGrid", EMOJIS.replace(/\uFE0F/g, ""), "이모지");

    var input = document.getElementById("blankTest");
    if (input) {
      input.addEventListener("input", inspect);
      var clearBtn = document.getElementById("blankTestClear");
      if (clearBtn) clearBtn.addEventListener("click", function () { input.value = ""; inspect(); input.focus(); });
    }
  });
})();
