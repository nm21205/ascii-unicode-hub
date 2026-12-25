/* 게임 닉네임 · SNS 꾸미기 특수문자 모음 — 검색, 원클릭 복사, 닉네임 조합, 유니코드 폰트 변환 */
(function () {
  "use strict";

  var DATA = {"groups": [{"id": "star", "title": "별 · 반짝임", "desc": "닉네임 앞뒤 장식, 별점, 반짝이는 강조에 쓰는 별 기호입니다.", "symbols": "★☆✦✧✩✪✫✬✭✮✯✰✱✲✳✴✵✶✷✸✹✺✻✼✽✾✿❀❁❂❃❄❅❆❇❈❉❊❋⋆⭑⭒✴✨"}, {"id": "heart", "title": "하트", "desc": "고백·감사·팬심 표현에 쓰는 하트 기호와 이모지입니다.", "symbols": "♥♡❤❥❣💕💖💗💘💙💚💛💜🖤🤍🤎💔💓💞💝💟💒"}, {"id": "crown", "title": "왕관 · 로열", "desc": "왕관·체스 기호로 닉네임에 '왕' 느낌을 줄 때 씁니다.", "symbols": "👑♔♕♖♗♘♙♚♛♜♝♞♟⚜️♠♣♦"}, {"id": "check", "title": "체크 · OX · 경고", "desc": "체크리스트, OX, 주의 표시에 쓰는 기호입니다.", "symbols": "✓✔✗✘☐☑☒✅❌⭕⚠️❗❓❕❔⁉️✚✖"}, {"id": "bracket", "title": "괄호 · 꾸미는 괄호", "desc": "【 】 『 』 「 」 《 》처럼 닉네임을 감싸는 괄호와 테두리 문자입니다.", "symbols": "【】『』「」《》〈〉（）〖〗〔〕〘〙〚〛﹝﹞⦅⦆╭╮╰╯╔╗╚╝╬═║"}, {"id": "divider", "title": "구분선 · 문장 장식", "desc": "프로필 소개글이나 캡션 구분선으로 쓰는 선·점 기호입니다.", "symbols": "───━┃┈┉┊┋┄┅┆┇•·…⋯〰〜～≡￣＿﹏﹍"}, {"id": "arrow", "title": "화살표 · 방향", "desc": "흐름·강조·프로필 링크 안내에 쓰는 화살표입니다.", "symbols": "→←↑↓↔↕⇒⇐⇔↗↘↙↖▶◀▲▼▷◁△▽↩↪⤴⤵⬅⬆⬇➡➔➜➝➞➟➠➤⟵⟶⟹⟸⇄⇅⇆⇧⇩⇦⇨⇛⇚➛➥➦➧➨➩➪➫➬➭➮➯➱"}, {"id": "number", "title": "숫자 · 첨자 · 원문자", "desc": "순서 표시, 위·아래첨자, 원문자 번호입니다.", "symbols": "⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳⑴⑵⑶⑷⑸⑹⑺⑻⑼⑽⑾⑿⒀⒁⒂❶❷❸❹❺"}, {"id": "emoji", "title": "자주 쓰는 이모지", "desc": "프로필·캡션에 자주 붙는 인기 이모지 모음입니다.", "symbols": "😀😃😄😁😆😅😂🤣😊😇🙂😉😍🥰😘😋😜🤪🤔🤨😐😑😶🙄😏😣😥😮🤐😯😪😫🥱😴😌😛🥳😎🥺😢😭😤😠😡🤯😳🥵🥶😱😨😰😬😓🤗🤭🫢🫣🤫🤤👍👎👌✌️🤞🤟🤘👏🙌🙏💪👀🫶❤️🧡💛💚💙💜🖤🤍💔❣️💕💞💓💗💖💘💝💟🔥✨⭐🌟💫💥💢💦💨🎉🎊🎈🎁🎂🍀🌸🌹🌺🌻🌼🍓🍒🍑🥑☕🍺🍗🍕🍔🍟🏆🥇🥈🥉👑💰💸💵💎📌📍📢📣💬💭📝📚📱💻🎮🎵🎶🚀✈️🚗🏠🛒🎯💡⏰⏳☀️🌤️☁️🌧️⛄🌙🌈🐶🐱🐰🐻🐼🦊🐯🐸🐧🐥"}], "fontMaps": {"bold": "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗", "italic": "𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧0123456789", "bolditalic": "𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛0123456789", "script": "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏0123456789", "boldscript": "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃0123456789", "gothic": "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷0123456789", "mono": "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿", "double": "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡", "circled": "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ⓪①②③④⑤⑥⑦⑧⑨"}, "fontLabels": [{"key": "bold", "label": "볼드 𝐁𝐨𝐥𝐝"}, {"key": "italic", "label": "이탤릭 𝐼𝑡𝑎𝑙𝑖𝑐"}, {"key": "bolditalic", "label": "볼드 이탤릭 𝑩𝒐𝒍𝒅"}, {"key": "script", "label": "필기체 𝒮𝒸𝓇𝒾𝓅𝓉"}, {"key": "boldscript", "label": "굵은 필기체 𝓑𝓸𝓵𝓭"}, {"key": "gothic", "label": "고딕/프락투어 𝔊𝔬𝔱𝔥𝔦𝔠"}, {"key": "mono", "label": "고정폭 𝙈𝙤𝙣𝙤"}, {"key": "double", "label": "겹줄 𝔻𝕠𝕦𝕓𝕝𝕖"}, {"key": "circled", "label": "원문자 Ⓒⓘⓡⓒⓛⓔ"}], "chartset": "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", "frames": [{"pre": "★彡[", "post": "]彡★", "label": "★彡[닉네임]彡★"}, {"pre": "༺♡", "post": "♡༻", "label": "༺♡닉네임♡༻"}, {"pre": "【", "post": "】", "label": "【닉네임】"}, {"pre": "『", "post": "』", "label": "『닉네임』"}, {"pre": "✦ ", "post": " ✦", "label": "✦ 닉네임 ✦"}, {"pre": "╰☆☆ ", "post": " ☆☆╮", "label": "╰☆☆ 닉네임 ☆☆╮"}, {"pre": "₊˚⊹ ", "post": " ⊹˚₊", "label": "₊˚⊹ 닉네임 ⊹˚₊"}, {"pre": "♡ ", "post": " ♡", "label": "♡ 닉네임 ♡"}, {"pre": "", "post": " ㅤ", "label": "닉네임 ㅤ (뒤에 투명 공백)"}], "dividers": ["────────────", "━━━━━━━━━━━━", "─┈─┈─┈─┈─", "•──────────•", "✧･ﾟ: *✧･ﾟ:*", "⋆｡°✩⋆｡°✩", "───── ⋆⋅☆⋅⋆ ─────", "·˚ ༘♡ ⋆｡˚", "─═≡═─", "◈───◈───◈"]};

  var container = null;
  var emptyEl = null;
  var query = "";

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }

  function splitGraphemes(str) {
    try {
      if (typeof Intl !== "undefined" && Intl.Segmenter) {
        var seg = new Intl.Segmenter("ko", { granularity: "grapheme" });
        return Array.from(seg.segment(str), function (x) { return x.segment; });
      }
    } catch (e) { /* 아래 기본 방식 */ }
    return Array.from(str).filter(function (c) { return c !== "\uFE0F"; });
  }

  function flash(btn, message) {
    btn.classList.add("copied");
    if (message) Clip.showToast(message);
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () { btn.classList.remove("copied"); }, 1300);
  }

  function copy(btn, text, message) {
    Clip.copyText(text).then(function (ok) {
      if (ok) flash(btn, message);
      else Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
    });
  }

  function renderGroups() {
    if (!container) return;
    var q = query.trim().toLowerCase();
    container.innerHTML = "";
    var totalShown = 0;

    DATA.groups.forEach(function (group) {
      var seen = {};
      var items = [];
      splitGraphemes(group.symbols).forEach(function (ch) {
        if (!ch || seen[ch]) return;
        seen[ch] = true;
        var code = pad4(ch.codePointAt(0));
        if (!q || ch.toLowerCase().indexOf(q) !== -1 || code.toLowerCase().indexOf(q) !== -1 || group.title.toLowerCase().indexOf(q) !== -1 || group.desc.toLowerCase().indexOf(q) !== -1) {
          items.push({ ch: ch, code: code });
        }
      });
      if (!items.length) return;
      totalShown += items.length;

      var section = document.createElement("section");
      section.className = "sym-group";
      section.setAttribute("data-group", group.id);
      var head = document.createElement("div");
      head.className = "sym-group-head";
      var h2 = document.createElement("h2");
      h2.textContent = group.title;
      var count = document.createElement("span");
      count.className = "count";
      count.textContent = items.length + "개";
      head.appendChild(h2);
      head.appendChild(count);
      section.appendChild(head);
      var descEl = document.createElement("p");
      descEl.className = "nick-group-desc";
      descEl.style.cssText = "margin:-4px 0 10px;font-size:.86rem;color:var(--muted);";
      descEl.textContent = group.desc;
      section.appendChild(descEl);

      var grid = document.createElement("div");
      grid.className = "sym-grid";
      items.forEach(function (it) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sym-chip";
        btn.setAttribute("data-char", it.ch);
        btn.setAttribute("aria-label", group.title + " " + it.ch + " (" + it.code + ") 복사");
        var glyph = document.createElement("span");
        glyph.className = "sym-glyph";
        glyph.textContent = it.ch;
        var code = document.createElement("span");
        code.className = "sym-code";
        code.textContent = it.code;
        btn.appendChild(glyph);
        btn.appendChild(code);
        btn.addEventListener("click", function () {
          copy(btn, it.ch, "복사했습니다: " + it.ch + " (" + it.code + ")");
        });
        grid.appendChild(btn);
      });
      section.appendChild(grid);
      container.appendChild(section);
    });

    if (emptyEl) emptyEl.hidden = totalShown !== 0;
  }

  function renderDividers() {
    var box = document.getElementById("dividerList");
    if (!box) return;
    DATA.dividers.forEach(function (line) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn divider-btn";
      btn.style.fontFamily = "var(--font-mono)";
      btn.style.letterSpacing = "0";
      btn.textContent = line;
      btn.addEventListener("click", function () {
        copy(btn, line, "구분선을 복사했습니다");
      });
      box.appendChild(btn);
    });
  }

  function renderFrames() {
    var box = document.getElementById("frameList");
    if (!box) return;
    var nameInput = document.getElementById("nickInput");
    var shownName = function () {
      var v = nameInput ? nameInput.value.trim() : "";
      return v || "닉네임";
    };
    var buttons = [];
    DATA.frames.forEach(function (f) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn frame-btn";
      btn.setAttribute("data-pre", f.pre);
      btn.setAttribute("data-post", f.post);
      btn.textContent = f.label.replace("닉네임", shownName());
      btn.addEventListener("click", function () {
        var text = f.pre + shownName() + f.post;
        copy(btn, text, "닉네임 조합을 복사했습니다: " + f.label.replace("닉네임", shownName()));
      });
      box.appendChild(btn);
      buttons.push({ btn: btn, f: f });
    });
    if (nameInput) {
      nameInput.addEventListener("input", function () {
        buttons.forEach(function (b) {
          b.btn.textContent = b.f.label.replace(/닉네임/g, shownName());
        });
      });
    }
  }

  function applyStyle(text, map) {
    var cs = DATA.chartset;
    var mapChars = Array.from(map);
    var out = "";
    Array.from(text).forEach(function (ch) {
      var idx = cs.indexOf(ch);
      out += idx === -1 ? ch : mapChars[idx];
    });
    return out;
  }

  var FONT_SHORT = { bold: "볼드", italic: "이탤릭", bolditalic: "볼드 기울임", script: "필기체", boldscript: "굵은 필기체", gothic: "고딕", mono: "고정폭", double: "겹줄", circled: "원문자" };

  function renderFonts() {
    var box = document.getElementById("fontStyles");
    var input = document.getElementById("nickText");
    if (!box || !input) return;
    box.innerHTML = "";
    var text = input.value || "";
    DATA.fontLabels.forEach(function (fl) {
      var converted = applyStyle(text, DATA.fontMaps[fl.key]);
      var row = document.createElement("div");
      row.className = "font-style-row";
      var label = document.createElement("span");
      label.className = "fs-label";
      label.textContent = FONT_SHORT[fl.key] || fl.label;
      var out = document.createElement("span");
      out.className = "fs-text";
      out.textContent = converted || "(영문·숫자를 입력하세요)";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn sm";
      btn.textContent = "복사";
      btn.addEventListener("click", function () {
        if (!converted) { Clip.showToast("변환할 영문·숫자가 없습니다"); return; }
        copy(btn, converted, "폰트 변환 결과를 복사했습니다");
      });
      row.appendChild(label);
      row.appendChild(out);
      row.appendChild(btn);
      box.appendChild(row);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    container = document.getElementById("nickGroups");
    emptyEl = document.getElementById("nickEmpty");
    if (!container) return;

    var search = document.getElementById("nickSearch");
    if (search) {
      search.addEventListener("input", function () {
        query = search.value;
        renderGroups();
      });
    }
    var modeBtns = document.querySelectorAll("[data-nick-mode]");
    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        modeBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var mode = b.getAttribute("data-nick-mode");
        if (search) {
          search.placeholder = mode === "emoji" ? "이모지 이름·코드로 검색 (예: 하트, 1F600)" : "기호·코드·분류명으로 검색 (예: 별, 하트, 2605)";
        }
      });
    });

    renderGroups();
    renderDividers();
    renderFrames();

    var nickText = document.getElementById("nickText");
    if (nickText) {
      nickText.addEventListener("input", renderFonts);
      renderFonts();
    }
  });
})();
