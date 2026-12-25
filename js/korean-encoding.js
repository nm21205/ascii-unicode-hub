/* 한글 깨짐 가이드용 간이 복구기 — CP1252/Latin-1 오해독 → UTF-8 / EUC-KR 재해독 */
(function () {
  "use strict";

  var CP1252_REV = {
    "\u20AC": 0x80, "\u201A": 0x82, "\u0192": 0x83, "\u201E": 0x84, "\u2026": 0x85,
    "\u2020": 0x86, "\u2021": 0x87, "\u02C6": 0x88, "\u2030": 0x89, "\u0160": 0x8A,
    "\u2039": 0x8B, "\u0152": 0x8C, "\u017D": 0x8E, "\u2018": 0x91, "\u2019": 0x92,
    "\u201C": 0x93, "\u201D": 0x94, "\u2022": 0x95, "\u2013": 0x96, "\u2014": 0x97,
    "\u02DC": 0x98, "\u2122": 0x99, "\u0161": 0x9A, "\u203A": 0x9B, "\u0153": 0x9C,
    "\u017E": 0x9E, "\u0178": 0x9F
  };

  function cp1252Encode(str) {
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      if (Object.prototype.hasOwnProperty.call(CP1252_REV, ch)) {
        bytes.push(CP1252_REV[ch]);
      } else {
        var code = str.charCodeAt(i);
        if (code <= 0xFF) bytes.push(code);
        else return null;
      }
    }
    return bytes;
  }

  function bytesToHex(bytes) {
    return bytes.map(function (b) {
      var h = b.toString(16).toUpperCase();
      return h.length < 2 ? "0" + h : h;
    }).join(" ");
  }

  function decodeBytes(bytes, encoding) {
    try {
      if (typeof TextDecoder === "undefined") return null;
      var dec = new TextDecoder(encoding, { fatal: true });
      return dec.decode(new Uint8Array(bytes));
    } catch (e) {
      return null;
    }
  }

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }

  function findCandidates(input) {
    var out = [];
    function add(label, text) {
      if (!text || text === input) return;
      if (/[\u0080-\u009F]/.test(text)) return; /* 중간 단계의 제어문자는 보여 주지 않고 다음 단계로 계속 */
      for (var i = 0; i < out.length; i++) if (out[i].text === text) return;
      out.push({ label: label, text: text });
    }

    var bytes = cp1252Encode(input);
    if (bytes) {
      var cur = input;
      for (var pass = 1; pass <= 2; pass++) {
        var b = cp1252Encode(cur);
        if (!b) break;
        var next = decodeBytes(b, "utf-8");
        if (!next) break;
        add(pass === 1 ? "UTF-8을 CP1252(Latin-1)로 잘못 읽은 경우" : "이중 인코딩 — UTF-8 오해독 2단계", next);
        cur = next;
      }
      var euckr1 = decodeBytes(bytes, "euc-kr");
      if (euckr1) add("EUC-KR(CP949) 바이트를 CP1252/Latin-1로 잘못 읽은 경우", euckr1);
      var pass1 = decodeBytes(bytes, "utf-8");
      if (pass1) {
        var b2 = cp1252Encode(pass1);
        if (b2) {
          var euckr2 = decodeBytes(b2, "euc-kr");
          if (euckr2) add("EUC-KR 오해독 + UTF-8 오해독이 섞인 경우", euckr2);
        }
      }
    }
    return out;
  }

  function update() {
    var inputEl = document.getElementById("kRecoverInput");
    var listEl = document.getElementById("kCandidates");
    var bytesEl = document.getElementById("kBytes");
    var noneEl = document.getElementById("kNoResult");
    if (!inputEl || !listEl) return;

    var raw = inputEl.value;
    listEl.innerHTML = "";
    if (bytesEl) {
      if (!raw) {
        bytesEl.textContent = "";
      } else {
        var cps = Array.from(raw).slice(0, 24).map(function (c) { return pad4(c.codePointAt(0)); }).join(" ");
        bytesEl.textContent = "입력 문자 코드: " + cps + (Array.from(raw).length > 24 ? " …" : "");
      }
    }
    if (!raw) {
      if (noneEl) { noneEl.hidden = false; noneEl.textContent = "위 칸에 깨진 글자(예: Ã­Â•Âœ, í•œê¸€, ÇÑ±Û)를 붙여넣으면 복구 후보를 보여 줍니다."; }
      return;
    }
    var cands = findCandidates(raw);
    if (!cands.length) {
      if (noneEl) {
        noneEl.hidden = false;
        noneEl.textContent = "흔한 복구 패턴(UTF-8 ↔ CP1252, EUC-KR ↔ CP1252)으로 되돌릴 수 없는 문자열입니다. 원본 파일·수정 전 데이터·백업이 있으면 그쪽에서 다시 변환해 보세요.";
      }
      return;
    }
    if (noneEl) noneEl.hidden = true;
    cands.forEach(function (c, idx) {
      var row = document.createElement("div");
      row.className = "candidate" + (idx === 0 ? " ok" : "");
      var label = document.createElement("span");
      label.className = "cand-label";
      label.textContent = c.label;
      var text = document.createElement("span");
      text.className = "cand-text";
      text.textContent = c.text;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn sm";
      btn.textContent = "복사";
      btn.addEventListener("click", function () {
        Clip.copyText(c.text).then(function (ok) {
          if (ok) {
            btn.classList.add("copied");
            btn.textContent = "복사됨 ✓";
            Clip.showToast("복구 결과를 복사했습니다");
            clearTimeout(btn._t);
            btn._t = setTimeout(function () { btn.classList.remove("copied"); btn.textContent = "복사"; }, 1400);
          }
        });
      });
      row.appendChild(label);
      row.appendChild(text);
      row.appendChild(btn);
      listEl.appendChild(row);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var inputEl = document.getElementById("kRecoverInput");
    if (!inputEl) return;
    inputEl.addEventListener("input", update);
    var clearBtn = document.getElementById("kRecoverClear");
    if (clearBtn) clearBtn.addEventListener("click", function () { inputEl.value = ""; update(); inputEl.focus(); });
    document.querySelectorAll(".k-sample").forEach(function (chip) {
      chip.addEventListener("click", function () {
        inputEl.value = chip.getAttribute("data-text") || chip.textContent;
        update();
      });
    });
    if (!inputEl.value) inputEl.value = "Ã­Â•Âœ";
    update();
  });
})();
