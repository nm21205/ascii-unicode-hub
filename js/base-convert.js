/* 2·8·10·16진수 & Base64 변환기 — BigInt 진수 동기화, UTF-8 안전 Base64 인코더/디코더 */
(function () {
  "use strict";

  var FIELDS = ["bin", "oct", "dec", "hex"];
  var RADIX = { bin: 2, oct: 8, dec: 10, hex: 16 };
  var INPUT_ID = { bin: "baseBin", oct: "baseOct", dec: "baseDec", hex: "baseHex" };
  var ERR_ID = { bin: "baseBinErr", oct: "baseOctErr", dec: "baseDecErr", hex: "baseHexErr" };
  var INVALID_DIGIT = {
    2: "2진수에는 0과 1만 입력할 수 있습니다.",
    8: "8진수에는 0~7 숫자만 입력할 수 있습니다.",
    10: "10진수에는 0~9 숫자만 입력할 수 있습니다 (소수점 불가).",
    16: "16진수에는 0~9, A~F만 입력할 수 있습니다."
  };

  var encoder = new TextEncoder();

  function parseField(raw, radix) {
    var s = String(raw == null ? "" : raw).trim();
    if (s === "") return { empty: true };
    s = s.replace(/[\s_]/g, "");
    if (s === "") return { empty: true };

    var neg = false;
    var sign = s.charAt(0);
    if (sign === "-" || sign === "\u2212") {
      neg = true;
      s = s.slice(1);
    } else if (sign === "+") {
      s = s.slice(1);
    }
    if (s === "") return { error: "정수만 입력할 수 있습니다." };

    var lower = s.toLowerCase();
    if (radix === 16 && lower.slice(0, 2) === "0x") s = s.slice(2);
    else if (radix === 2 && lower.slice(0, 2) === "0b") s = s.slice(2);
    else if (radix === 8 && lower.slice(0, 2) === "0o") s = s.slice(2);
    if (s === "") return { error: "정수를 입력하세요." };

    var digits = s.toLowerCase();
    var value = 0n;
    var base = BigInt(radix);
    for (var i = 0; i < digits.length; i++) {
      var ch = digits.charAt(i);
      var d = "0123456789abcdef".indexOf(ch);
      if (d === -1) return { error: INVALID_DIGIT[radix] };
      if (d >= radix) return { error: INVALID_DIGIT[radix] };
      value = value * base + BigInt(d);
    }
    if (neg) value = -value;
    return { value: value };
  }

  function rawString(value, radix) {
    var neg = value < 0n;
    var abs = neg ? -value : value;
    var s = abs.toString(radix);
    if (radix === 16) s = s.toUpperCase();
    return (neg ? "-" : "") + s;
  }

  function groupBinary(s) {
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var grouped = s.replace(/\B(?=(\d{4})+$)/g, " ");
    return (neg ? "-" : "") + grouped;
  }

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }

  /* ---------- 탭 ---------- */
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

  /* ---------- 진수 변환기 ---------- */
  var currentValue = null;
  var groupOn = false;
  var inputs = {};
  var errors = {};
  var previewEl = null;

  function clearFieldState(id) {
    if (inputs[id]) inputs[id].classList.remove("invalid");
    if (errors[id]) errors[id].textContent = "";
  }

  function setFieldValue(id, str) {
    if (!inputs[id]) return;
    inputs[id].value = str;
    inputs[id].classList.remove("invalid");
    if (errors[id]) errors[id].textContent = "";
  }

  function setPreview(kind, parts) {
    if (!previewEl) return;
    previewEl.className = "base-preview" + (kind ? " " + kind : "");
    previewEl.innerHTML = "";
    parts.forEach(function (p) {
      if (p && typeof p === "object") {
        var span = document.createElement("span");
        span.className = p.className || "";
        span.textContent = p.text;
        previewEl.appendChild(span);
      } else {
        previewEl.appendChild(document.createTextNode(String(p)));
      }
    });
  }

  function renderPreview() {
    if (!previewEl) return;
    if (currentValue === null) {
      return;
    }
    var v = currentValue;
    if (v < 0n) {
      setPreview("warn", ["음수(", rawString(v, 10), ")는 유니코드 문자로 표시할 수 없습니다. 0 이상의 정수를 입력하면 아스키·유니코드 문자를 보여 줍니다."]);
      return;
    }
    if (v > 0x10ffffn) {
      setPreview("warn", ["정수 ", rawString(v, 10), "은 유니코드 최대 코드 포인트(U+10FFFF, 1,114,111)를 넘어 문자로 표시할 수 없습니다."]);
      return;
    }
    var cp = Number(v);
    if (cp >= 0xd800 && cp <= 0xdfff) {
      setPreview("warn", ["U+" + cp.toString(16).toUpperCase() + "은 UTF-16 서로게이트 영역이라 단독 문자로 표시할 수 없습니다."]);
      return;
    }
    var parts = [];
    parts.push("십진수 ");
    parts.push(rawString(v, 10));
    parts.push(" = ");
    if (cp < 0x20 || cp === 0x7f) {
      parts.push("제어문자 ");
      parts.push(pad4(cp));
      parts.push(" · UTF-8 ");
      parts.push(String(encoder.encode(String.fromCodePoint(cp)).length));
      parts.push("바이트 · HTML 엔티티 &#");
      parts.push(String(cp));
      parts.push("; / &#x");
      parts.push(cp.toString(16).toUpperCase());
      parts.push(";");
      setPreview("", parts);
      return;
    }
    var ch = String.fromCodePoint(cp);
    parts.push(cp < 0x80 ? "아스키 문자 " : "유니코드 문자 ");
    parts.push({ className: "bp-glyph", text: ch });
    parts.push(" ");
    parts.push(pad4(cp));
    parts.push(" · UTF-8 ");
    parts.push(String(encoder.encode(ch).length));
    parts.push("바이트 · HTML 엔티티 &#");
    parts.push(String(cp));
    parts.push("; / &#x");
    parts.push(cp.toString(16).toUpperCase());
    parts.push(";");
    setPreview("", parts);
  }

  function setAllFrom(value, skipId) {
    var bin = rawString(value, 2);
    FIELDS.forEach(function (id) {
      if (id === skipId) return;
      var str = rawString(value, RADIX[id]);
      if (id === "bin" && groupOn) str = groupBinary(str);
      setFieldValue(id, str);
    });
    return bin;
  }

  function handleInput(id) {
    var radix = RADIX[id];
    var parsed = parseField(inputs[id].value, radix);

    if (parsed.empty) {
      currentValue = null;
      FIELDS.forEach(function (f) {
        if (f !== id) setFieldValue(f, "");
        else clearFieldState(f);
      });
      if (previewEl) {
        previewEl.className = "base-preview muted";
        previewEl.textContent = "값을 입력하면 해당 정수가 가리키는 아스키·유니코드 문자를 함께 보여 줍니다.";
      }
      return;
    }

    if (parsed.error) {
      currentValue = null;
      if (errors[id]) errors[id].textContent = parsed.error;
      if (inputs[id]) inputs[id].classList.add("invalid");
      FIELDS.forEach(function (f) {
        if (f !== id) setFieldValue(f, "");
      });
      if (previewEl) {
        previewEl.className = "base-preview warn";
        previewEl.textContent = "입력 오류: " + parsed.error;
      }
      return;
    }

    currentValue = parsed.value;
    clearFieldState(id);
    setAllFrom(parsed.value, id);
    renderPreview();
  }

  function initBase() {
    FIELDS.forEach(function (id) {
      inputs[id] = document.getElementById(INPUT_ID[id]);
      errors[id] = document.getElementById(ERR_ID[id]);
    });
    previewEl = document.getElementById("baseCharPreview");
    if (!inputs.dec || !previewEl) return;

    FIELDS.forEach(function (id) {
      var el = inputs[id];
      if (!el) return;
      el.addEventListener("input", function () { handleInput(id); });
    });

    var toggle = document.getElementById("baseGroupToggle");
    if (toggle) {
      groupOn = !!toggle.checked;
      toggle.addEventListener("change", function () {
        groupOn = !!toggle.checked;
        if (currentValue !== null) {
          var bin = rawString(currentValue, 2);
          setFieldValue("bin", groupOn ? groupBinary(bin) : bin);
        }
      });
    }

    document.querySelectorAll(".base-copy").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var field = btn.getAttribute("data-field");
        if (!field || currentValue === null) {
          Clip.showToast("복사할 값이 없습니다.");
          return;
        }
        var text = rawString(currentValue, RADIX[field]);
        Clip.copyWithButton(text, btn, field.toUpperCase() + " 값을 복사했습니다!");
      });
    });

    document.querySelectorAll(".base-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var id = chip.getAttribute("data-radix");
        var val = chip.getAttribute("data-value");
        if (!inputs[id]) return;
        inputs[id].value = val;
        inputs[id].focus();
        handleInput(id);
      });
    });

    /* 초기값: DEC 칸에 적힌 값 기준으로 동기화 */
    if (inputs.dec.value.trim() !== "") {
      handleInput("dec");
    } else {
      previewEl.className = "base-preview muted";
      previewEl.textContent = "값을 입력하면 해당 정수가 가리키는 아스키·유니코드 문자를 함께 보여 줍니다.";
    }
  }

  /* ---------- Base64 ---------- */
  var b64Mode = "encode";
  var b64UrlSafe = false;

  function bytesToBinary(bytes) {
    var s = "";
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return s;
  }

  function b64Encode(text) {
    var bytes = encoder.encode(text);
    var out = btoa(bytesToBinary(bytes));
    if (b64UrlSafe) out = out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return { out: out, inBytes: bytes.length };
  }

  function b64Decode(raw) {
    var s = String(raw || "").replace(/\s+/g, "");
    if (!s) return { empty: true };
    var normalized = s.replace(/-/g, "+").replace(/_/g, "/");
    if (/[^A-Za-z0-9+/=]/.test(normalized)) {
      return { error: "Base64 문자열에 사용할 수 없는 문자가 있습니다. (A~Z, a~z, 0~9, +, /, =, URL-safe의 -, _ 만 사용)" };
    }
    if (/=[^=]/.test(normalized)) {
      return { error: "패딩(=)은 문자열 끝에만 올 수 있습니다." };
    }
    var unpadded = normalized.replace(/=+$/, "");
    if (!unpadded) return { error: "Base64 데이터가 없습니다." };
    if (unpadded.length % 4 === 1) {
      return { error: "Base64 길이가 올바르지 않습니다 (글자 수가 4의 배수보다 1 많습니다)." };
    }
    var padLen = (4 - (unpadded.length % 4)) % 4;
    var padded = unpadded + "=".repeat(padLen);
    var bin;
    try {
      bin = atob(padded);
    } catch (e) {
      return { error: "Base64 문자열이 아닙니다. 형식을 확인해 주세요." };
    }
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var text;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (e2) {
      return { error: "Base64는 해독했지만 UTF-8 텍스트가 아닙니다 (이미지·압축 파일 같은 바이너리 데이터일 수 있습니다)." };
    }
    return { out: text, outBytes: bytes.length };
  }

  function initB64() {
    var input = document.getElementById("b64Input");
    var output = document.getElementById("b64Output");
    if (!input || !output) return;
    var note = document.getElementById("b64Note");
    var meta = document.getElementById("b64Meta");
    var urlSafe = document.getElementById("b64UrlSafe");
    var btnCopy = document.getElementById("b64Copy");
    var btnSwap = document.getElementById("b64Swap");
    var btnClear = document.getElementById("b64Clear");
    var modeBtns = Array.prototype.slice.call(document.querySelectorAll(".b64-mode-btn"));

    if (urlSafe) b64UrlSafe = !!urlSafe.checked;

    function setMode(mode) {
      b64Mode = mode;
      modeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
      });
    }

    function showNote(kind, msg) {
      if (!note) return;
      if (!msg) {
        note.hidden = true;
        note.textContent = "";
        note.className = "msg-note";
        return;
      }
      note.hidden = false;
      note.className = "msg-note" + (kind ? " " + kind : "");
      note.textContent = msg;
    }

    function setMeta(parts) {
      if (!meta) return;
      meta.innerHTML = "";
      parts.forEach(function (p) {
        if (p && typeof p === "object" && p.strong) {
          var st = document.createElement("strong");
          st.textContent = p.text;
          meta.appendChild(st);
        } else {
          meta.appendChild(document.createTextNode(String(p)));
        }
      });
    }

    function run() {
      var text = input.value;
      if (b64Mode === "encode") {
        if (text === "") {
          output.value = "";
          showNote("", "");
          setMeta([]);
          return;
        }
        var enc = b64Encode(text);
        output.value = enc.out;
        showNote("", "");
        setMeta(["입력 ", { strong: true, text: String(enc.inBytes) }, "바이트(UTF-8) → Base64 ", { strong: true, text: String(enc.out.length) }, "자", b64UrlSafe ? " (URL-safe, 패딩 생략)" : ""]);
      } else {
        var res = b64Decode(text);
        if (res.empty) {
          output.value = "";
          showNote("", "");
          setMeta([]);
          return;
        }
        if (res.error) {
          output.value = "";
          showNote("error", res.error);
          setMeta(["Base64 ", { strong: true, text: String(text.replace(/\s+/g, "").length) }, "자 → 해독 실패"]);
          return;
        }
        output.value = res.out;
        showNote("", "");
        setMeta(["Base64 ", { strong: true, text: String(text.replace(/\s+/g, "").length) }, "자 → ", { strong: true, text: String(res.outBytes) }, "바이트(UTF-8) 해독"]);
      }
    }

    input.addEventListener("input", run);

    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.getAttribute("data-mode"));
        run();
      });
    });

    if (urlSafe) {
      urlSafe.addEventListener("change", function () {
        b64UrlSafe = !!urlSafe.checked;
        if (b64Mode === "encode") run();
      });
    }

    document.querySelectorAll(".b64-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var mode = chip.getAttribute("data-mode") || "encode";
        var text = chip.getAttribute("data-text") || "";
        setMode(mode);
        input.value = text;
        input.focus();
        run();
      });
    });

    if (btnCopy) {
      btnCopy.addEventListener("click", function () {
        if (!output.value) {
          Clip.showToast("복사할 결과가 없습니다.");
          return;
        }
        Clip.copyWithButton(output.value, btnCopy, "변환 결과를 복사했습니다!");
      });
    }

    if (btnSwap) {
      btnSwap.addEventListener("click", function () {
        if (!output.value) {
          Clip.showToast("바꿀 결과가 없습니다.");
          return;
        }
        var next = output.value;
        setMode(b64Mode === "encode" ? "decode" : "encode");
        input.value = next;
        run();
        input.focus();
        Clip.showToast(b64Mode === "decode" ? "결과를 입력으로 보내고 디코딩 모드로 바꿨습니다." : "결과를 입력으로 보내고 인코딩 모드로 바꿨습니다.");
      });
    }

    if (btnClear) {
      btnClear.addEventListener("click", function () {
        input.value = "";
        input.focus();
        run();
      });
    }

    setMode("encode");
    run();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTabs();
    initBase();
    initB64();
  });
})();
