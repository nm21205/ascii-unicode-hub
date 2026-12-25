/* 아스키 아트(문자 그림) 페이지 — 사진 → 아스키 아트 변환기, 글자 배너 생성기, 인기 텍스트 아트 모음
   모든 변환은 브라우저(Canvas) 안에서만 처리되며 사진은 서버로 전송되지 않습니다. */
(function () {
  "use strict";

  /* =========================================================
     1) 사진 → 아스키 아트 변환기
     ========================================================= */

  /* 문자셋: 어두운 픽셀 → 밝은 픽셀 순서 */
  var CHARSETS = {
    standard: { label: "표준 @%#*+=-:.", chars: "@%#*+=-:. " },
    block: { label: "블록 █▓▒░", chars: "█▓▒░ " },
    digits: { label: "숫자·기호 MNHQ$OC?7>!:-;.", chars: "MNHQ$OC?7>!:-;. " }
  };

  /* 내장 샘플 그림 3종 — Canvas로 직접 그린다 (외부 이미지 없음) */
  function drawCat(g) {
    g.lineCap = "round";
    g.lineJoin = "round";
    /* 머리 */
    g.strokeStyle = "#000000";
    g.lineWidth = 7;
    g.beginPath();
    g.ellipse(100, 88, 52, 44, 0, 0, Math.PI * 2);
    g.stroke();
    /* 귀 (검은 삼각형 + 안쪽 흰 삼각형) */
    g.fillStyle = "#000000";
    g.beginPath(); g.moveTo(62, 54); g.lineTo(46, 8); g.lineTo(94, 36); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(138, 54); g.lineTo(154, 8); g.lineTo(106, 36); g.closePath(); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.moveTo(63, 46); g.lineTo(54, 20); g.lineTo(82, 36); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(137, 46); g.lineTo(146, 20); g.lineTo(118, 36); g.closePath(); g.fill();
    /* 이마 줄무늬 */
    g.strokeStyle = "#000000";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(84, 48); g.lineTo(86, 60);
    g.moveTo(100, 44); g.lineTo(100, 58);
    g.moveTo(116, 48); g.lineTo(114, 60);
    g.stroke();
    /* 눈 */
    g.fillStyle = "#000000";
    g.beginPath(); g.arc(80, 84, 9, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(120, 84, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(83, 81, 2.8, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(123, 81, 2.8, 0, Math.PI * 2); g.fill();
    /* 코 */
    g.fillStyle = "#000000";
    g.beginPath(); g.moveTo(93, 100); g.lineTo(107, 100); g.lineTo(100, 108); g.closePath(); g.fill();
    /* 입 */
    g.strokeStyle = "#000000";
    g.lineWidth = 3.5;
    g.beginPath(); g.moveTo(100, 108); g.lineTo(100, 112); g.stroke();
    g.beginPath(); g.arc(92, 112, 8, 0, Math.PI); g.stroke();
    g.beginPath(); g.arc(108, 112, 8, 0, Math.PI); g.stroke();
    /* 수염 */
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(56, 94); g.lineTo(14, 86);
    g.moveTo(56, 102); g.lineTo(10, 104);
    g.moveTo(56, 110); g.lineTo(14, 124);
    g.moveTo(144, 94); g.lineTo(186, 86);
    g.moveTo(144, 102); g.lineTo(190, 104);
    g.moveTo(144, 110); g.lineTo(186, 124);
    g.stroke();
  }

  function drawSmile(g) {
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = "#000000";
    g.lineWidth = 9;
    g.beginPath();
    g.arc(100, 100, 82, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "#000000";
    g.beginPath(); g.arc(72, 82, 10, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(128, 82, 10, 0, Math.PI * 2); g.fill();
    g.lineWidth = 9;
    g.beginPath();
    g.arc(100, 100, 48, 0.18 * Math.PI, 0.82 * Math.PI);
    g.stroke();
  }

  function drawRocket(g) {
    g.lineCap = "round";
    g.lineJoin = "round";
    /* 별 */
    g.fillStyle = "#000000";
    [[24, 30, 4], [172, 46, 5], [26, 120, 3.5], [178, 148, 4], [36, 206, 3], [164, 222, 3.5], [152, 18, 3]].forEach(function (s) {
      g.beginPath();
      g.arc(s[0], s[1], s[2], 0, Math.PI * 2);
      g.fill();
    });
    /* 날개 */
    g.fillStyle = "#000000";
    g.beginPath(); g.moveTo(62, 158); g.lineTo(26, 224); g.lineTo(62, 204); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(138, 158); g.lineTo(174, 224); g.lineTo(138, 204); g.closePath(); g.fill();
    /* 몸통 */
    g.beginPath();
    g.moveTo(100, 16);
    g.bezierCurveTo(136, 60, 138, 84, 138, 104);
    g.lineTo(138, 206);
    g.lineTo(62, 206);
    g.lineTo(62, 104);
    g.bezierCurveTo(62, 84, 64, 60, 100, 16);
    g.closePath();
    g.fill();
    /* 창문 */
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(100, 106, 21, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#000000";
    g.beginPath(); g.arc(100, 106, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath(); g.arc(104, 102, 3, 0, Math.PI * 2); g.fill();
    /* 몸통의 흰 띠 */
    g.fillRect(62, 182, 76, 6);
    /* 불꽃 */
    g.fillStyle = "#8b8f96";
    g.beginPath(); g.moveTo(70, 212); g.quadraticCurveTo(100, 258, 130, 212); g.closePath(); g.fill();
    g.fillStyle = "#4b5563";
    g.beginPath(); g.moveTo(84, 212); g.quadraticCurveTo(100, 242, 116, 212); g.closePath(); g.fill();
  }

  var SAMPLES = {
    cat: { label: "고양이", w: 200, h: 160, draw: drawCat },
    smile: { label: "스마일", w: 200, h: 200, draw: drawSmile },
    rocket: { label: "로켓", w: 200, h: 260, draw: drawRocket }
  };

  function drawSampleToCanvas(key, canvas) {
    var s = SAMPLES[key];
    if (!s || !canvas) return;
    var g = canvas.getContext("2d");
    if (!g) return;
    g.save();
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, canvas.width, canvas.height);
    var scale = Math.min(canvas.width / s.w, canvas.height / s.h);
    g.translate((canvas.width - s.w * scale) / 2, (canvas.height - s.h * scale) / 2);
    g.scale(scale, scale);
    s.draw(g);
    g.restore();
  }

  /* 캔버스의 픽셀 밝기를 문자셋으로 바꿔 아스키 아트 문자열을 만든다 */
  function canvasToAscii(src, cols, chars, invert) {
    var sw = src.width;
    var sh = src.height;
    /* 글자 한 칸은 가로:세로가 약 1:2 비율이므로 세로 줄 수를 절반으로 줄인다 */
    var rows = Math.max(1, Math.round(cols * (sh / sw) * 0.5));
    var tmp = document.createElement("canvas");
    tmp.width = cols;
    tmp.height = rows;
    var g = tmp.getContext("2d");
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, cols, rows);
    g.imageSmoothingEnabled = true;
    g.drawImage(src, 0, 0, cols, rows);
    var data = g.getImageData(0, 0, cols, rows).data;
    var n = chars.length;
    var out = [];
    for (var y = 0; y < rows; y++) {
      var line = "";
      for (var x = 0; x < cols; x++) {
        var i = (y * cols + x) * 4;
        var lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        if (invert) lum = 255 - lum;
        var idx = Math.floor((lum / 256) * n);
        if (idx < 0) idx = 0;
        if (idx >= n) idx = n - 1;
        line += chars.charAt(idx);
      }
      out.push(line.replace(/\s+$/, ""));
    }
    return out.join("\n");
  }

  function flash(btn, message) {
    var original = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", original);
    btn.classList.add("copied");
    btn.textContent = "복사됨 ✓";
    Clip.showToast(message || "복사했습니다!");
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      btn.classList.remove("copied");
      btn.textContent = original;
    }, 1500);
  }

  var state = { source: null, sourceName: "", sampleKey: "" };

  function initPhoto() {
    var drop = document.getElementById("dropZone");
    var input = document.getElementById("photoInput");
    var widthEl = document.getElementById("artWidth");
    var widthVal = document.getElementById("artWidthVal");
    var charsetEl = document.getElementById("artCharset");
    var invertEl = document.getElementById("artInvert");
    var outEl = document.getElementById("artOutput");
    var statusEl = document.getElementById("artStatus");
    var copyBtn = document.getElementById("artCopyBtn");
    var downloadBtn = document.getElementById("artDownloadBtn");
    if (!drop || !input || !outEl || !widthEl || !charsetEl || !invertEl) return;

    function render() {
      if (!state.source) return "";
      var cols = parseInt(widthEl.value, 10) || 80;
      var setKey = CHARSETS[charsetEl.value] ? charsetEl.value : "standard";
      var set = CHARSETS[setKey];
      var invert = !!invertEl.checked;
      var text = canvasToAscii(state.source, cols, set.chars, invert);
      outEl.textContent = text;
      var lines = text ? text.split("\n").length : 0;
      if (statusEl) {
        statusEl.textContent = "";
        var name = document.createElement("strong");
        name.textContent = state.sourceName || "사진";
        statusEl.appendChild(name);
        statusEl.appendChild(document.createTextNode(
          " · " + cols + "자 × " + lines + "줄 · " + set.label +
          (invert ? " · 명암 반전" : "") + " · 브라우저에서만 변환"
        ));
      }
      return text;
    }

    function markSample(key) {
      document.querySelectorAll(".aa-sample-btn").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-sample") === key ? "true" : "false");
      });
    }

    function selectSample(key) {
      var s = SAMPLES[key];
      if (!s) return;
      var c = document.createElement("canvas");
      c.width = s.w * 3;
      c.height = s.h * 3;
      drawSampleToCanvas(key, c);
      state.source = c;
      state.sourceName = s.label + " 샘플";
      state.sampleKey = key;
      markSample(key);
      render();
    }

    document.querySelectorAll(".aa-sample-btn").forEach(function (btn) {
      var key = btn.getAttribute("data-sample");
      var thumb = btn.querySelector("canvas");
      if (thumb) drawSampleToCanvas(key, thumb);
      btn.addEventListener("click", function () { selectSample(key); });
    });

    function loadFile(file) {
      if (!file) return;
      if (file.type && file.type.indexOf("image/") !== 0) {
        Clip.showToast("이미지 파일(PNG·JPG·GIF·WebP)만 불러올 수 있습니다.");
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var iw = img.naturalWidth || img.width;
        var ih = img.naturalHeight || img.height;
        if (!iw || !ih) {
          Clip.showToast("이미지를 읽지 못했습니다. 다른 파일을 선택해 주세요.");
          return;
        }
        var maxDim = 640;
        var scale = Math.min(1, maxDim / Math.max(iw, ih));
        var c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(iw * scale));
        c.height = Math.max(1, Math.round(ih * scale));
        var g = c.getContext("2d");
        g.fillStyle = "#ffffff";
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        state.source = c;
        state.sourceName = file.name || "불러온 사진";
        state.sampleKey = "";
        markSample("");
        render();
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        Clip.showToast("이미지를 읽지 못했습니다. 다른 파일을 선택해 주세요.");
      };
      img.src = url;
    }

    input.addEventListener("change", function () {
      if (input.files && input.files[0]) loadFile(input.files[0]);
    });

    ["dragenter", "dragover"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) {
        e.preventDefault();
        e.stopPropagation();
        drop.classList.add("dragover");
      });
    });
    ["dragleave", "dragend"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) {
        e.preventDefault();
        e.stopPropagation();
        drop.classList.remove("dragover");
      });
    });
    drop.addEventListener("drop", function (e) {
      e.preventDefault();
      e.stopPropagation();
      drop.classList.remove("dragover");
      var dt = e.dataTransfer;
      var file = dt && dt.files && dt.files[0];
      if (file) loadFile(file);
    });

    widthEl.addEventListener("input", function () {
      if (widthVal) widthVal.textContent = widthEl.value + "자";
      render();
    });
    charsetEl.addEventListener("change", render);
    invertEl.addEventListener("change", render);

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = outEl.textContent || "";
        if (!text) {
          Clip.showToast("먼저 사진이나 샘플을 불러와 주세요.");
          return;
        }
        Clip.copyText(text).then(function (ok) {
          if (ok) flash(copyBtn, "아스키 아트를 복사했습니다!");
          else Clip.showToast("복사에 실패했습니다. 미리보기를 직접 선택해 복사해 주세요.");
        });
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        var text = outEl.textContent || "";
        if (!text) {
          Clip.showToast("먼저 사진이나 샘플을 불러와 주세요.");
          return;
        }
        try {
          var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "ascii-art.txt";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          Clip.showToast("ascii-art.txt 파일로 저장했습니다.");
        } catch (e) {
          Clip.showToast("다운로드를 시작하지 못했습니다.");
        }
      });
    }

    if (widthVal) widthVal.textContent = widthEl.value + "자";
    /* 처음에는 내장 샘플(고양이)로 미리보기를 채워 둔다 */
    selectSample("cat");
  }

  /* =========================================================
     2) 글자 → 큰 ASCII 배너 생성기 (5×5 도트 폰트, 3가지 스타일)
     ========================================================= */

  var FONT_SRC = {
    "A": ".###./#...#/#####/#...#/#...#",
    "B": "####./#...#/####./#...#/####.",
    "C": ".####/#..../#..../#..../.####",
    "D": "####./#...#/#...#/#...#/####.",
    "E": "#####/#..../####./#..../#####",
    "F": "#####/#..../####./#..../#....",
    "G": ".####/#..../#.###/#...#/.####",
    "H": "#...#/#...#/#####/#...#/#...#",
    "I": "#####/..#../..#../..#../#####",
    "J": "..###/....#/....#/#...#/.###.",
    "K": "#...#/#..#./###../#..#./#...#",
    "L": "#..../#..../#..../#..../#####",
    "M": "#...#/##.##/#.#.#/#...#/#...#",
    "N": "#...#/##..#/#.#.#/#..##/#...#",
    "O": ".###./#...#/#...#/#...#/.###.",
    "P": "####./#...#/####./#..../#....",
    "Q": ".###./#...#/#.#.#/#..#./.##.#",
    "R": "####./#...#/####./#..#./#...#",
    "S": ".####/#..../.###./....#/####.",
    "T": "#####/..#../..#../..#../..#..",
    "U": "#...#/#...#/#...#/#...#/.###.",
    "V": "#...#/#...#/#...#/.#.#./..#..",
    "W": "#...#/#...#/#.#.#/##.##/#...#",
    "X": "#...#/.#.#./..#../.#.#./#...#",
    "Y": "#...#/.#.#./..#../..#../..#..",
    "Z": "#####/...#./..#../.#.../#####",
    "0": ".###./#...#/#.#.#/#...#/.###.",
    "1": "..#../.##../..#../..#../.###.",
    "2": ".###./#...#/..#../.#.../#####",
    "3": "####./....#/.###./....#/####.",
    "4": "#..#./#..#./#####/...#./...#.",
    "5": "#####/#..../####./....#/####.",
    "6": ".###./#..../####./#...#/.###.",
    "7": "#####/....#/...#./..#../..#..",
    "8": ".###./#...#/.###./#...#/.###.",
    "9": ".###./#...#/.####/....#/.###.",
    " ": "...../...../...../...../.....",
    "!": "..#../..#../..#../...../..#..",
    "?": ".###./#...#/..##./...../..#..",
    ".": "...../...../...../...../..#..",
    ",": "...../...../...../..#../.#...",
    "-": "...../...../#####/...../.....",
    "_": "...../...../...../...../#####",
    "+": "...../..#../.###./..#../.....",
    "=": "...../#####/...../#####/.....",
    ":": "...../..#../...../..#../.....",
    ";": "...../..#../...../..#../.#...",
    "*": "..#../#.#.#/.###./#.#.#/..#..",
    "#": ".#.#./#####/.#.#./#####/.#.#.",
    "/": "....#/...#./..#../.#.../#....",
    "\\": "#..../.#.../..#../...#./....#",
    "@": ".###./#.#.#/#.###/#..../.###.",
    "&": ".##../#..#./.##.#/#..#./.##.#",
    "'": "..#../..#../...../...../.....",
    "\"": ".#.#./.#.#./...../...../.....",
    "(": "...#./..#../..#../..#../...#.",
    ")": ".#.../..#../..#../..#../.#...",
    "<": "...#./..#../.#.../..#../...#.",
    ">": ".#.../..#../...#./..#../.#...",
    "^": "..#../.#.#./#...#/...../.....",
    "%": "##..#/...#./..#../.#.../#..##",
    "$": ".###./#.#../.###./..#.#/.###.",
    "~": "...../.#.../#.#.#/...#./.....",
    "[": ".###./.#.../.#.../.#.../.###.",
    "]": ".###./...#./...#./...#./.###.",
    "{": "..##./..#../.#.../..#../..##.",
    "}": ".##../..#../...#./..#../.##..",
    "|": "..#../..#../..#../..#../..#..",
    "`": ".#.../..#../...../...../....."
  };

  /* "/"로 이어 붙인 5줄 문자열을 5×5 배열로 미리 풀어 둔다 */
  var FONT = {};
  Object.keys(FONT_SRC).forEach(function (k) {
    FONT[k] = FONT_SRC[k].split("/");
  });

  var BANNER_STYLES = {
    block: {
      label: "블록(█)",
      px: "██",
      gap: " ",
      indent: function () { return ""; }
    },
    slash: {
      label: "슬래시(//)",
      px: "//",
      gap: " ",
      indent: function (row) { return new Array((4 - row) * 2 + 1).join(" "); }
    },
    hash: {
      label: "해시(##)",
      px: "##",
      gap: " ",
      indent: function () { return ""; }
    }
  };

  function buildBanner(text, styleKey) {
    var style = BANNER_STYLES[styleKey] || BANNER_STYLES.block;
    var rows = ["", "", "", "", ""];
    var unknown = 0;
    var chars = text.split("");
    chars.forEach(function (ch, ci) {
      var key = ch === "\t" ? " " : ch;
      if (!FONT[key]) {
        unknown++;
        key = "?";
      }
      var glyph = FONT[key];
      for (var r = 0; r < 5; r++) {
        var rowPx = "";
        for (var c = 0; c < 5; c++) {
          rowPx += glyph[r].charAt(c) === "#" ? style.px : "  ";
        }
        rows[r] += (ci > 0 ? style.gap : "") + rowPx;
      }
    });
    var out = rows.map(function (line, r) {
      return (style.indent(r) + line).replace(/\s+$/, "");
    });
    return { text: out.join("\n"), unknown: unknown };
  }

  function initBanner() {
    var inputEl = document.getElementById("bannerInput");
    var outEl = document.getElementById("bannerOutput");
    var noteEl = document.getElementById("bannerNote");
    var copyBtn = document.getElementById("bannerCopyBtn");
    if (!inputEl || !outEl) return;
    var style = "block";

    function update() {
      var raw = inputEl.value;
      var upper = raw.toUpperCase();
      if (upper !== raw) inputEl.value = upper;
      var res = buildBanner(upper, style);
      outEl.textContent = res.text;
      if (noteEl) {
        if (res.unknown > 0) {
          noteEl.textContent = "지원하지 않는 문자 " + res.unknown + "개는 '?'로 바꿔 표시했습니다. 큰 글자 배너는 영문(A-Z), 숫자(0-9), 기본 기호(! ? . , - _ + = : ; / * # @ & ' \" ( ) [ ] < >)만 지원합니다.";
          noteEl.className = "msg-note warn";
          noteEl.hidden = false;
        } else {
          noteEl.textContent = "";
          noteEl.className = "msg-note";
          noteEl.hidden = true;
        }
      }
    }

    inputEl.addEventListener("input", update);

    document.querySelectorAll(".banner-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        inputEl.value = chip.getAttribute("data-text") || "";
        update();
        inputEl.focus();
      });
    });

    document.querySelectorAll(".mode-btn[data-style]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        style = btn.getAttribute("data-style") || "block";
        document.querySelectorAll(".mode-btn[data-style]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        update();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = outEl.textContent || "";
        if (!text) {
          Clip.showToast("먼저 배너에 쓸 글자를 입력해 주세요.");
          return;
        }
        Clip.copyText(text).then(function (ok) {
          if (ok) flash(copyBtn, "ASCII 배너를 복사했습니다!");
          else Clip.showToast("복사에 실패했습니다. 미리보기를 직접 선택해 복사해 주세요.");
        });
      });
    }

    update();
  }

  /* =========================================================
     3) 인기 텍스트 아트 · 이모티콘 원클릭 복사 모음
     ========================================================= */

  var TEXT_ARTS = [
    { id: "cat-face", name: "고양이 얼굴", tag: "동물",
      art: [
        " /\\_/\\",
        "( o.o )",
        " > ^ <"
      ].join("\n") },
    { id: "cat-kao", name: "냐옹 고양이", tag: "동물",
      art: [
        " ／l、",
        "（ﾟ､ ｡ ７",
        "  l、 ~ヽ",
        "  じしf_,)ノ"
      ].join("\n") },
    { id: "dog", name: "강아지", tag: "동물",
      art: [
        "   / \\__",
        "  (    @\\___",
        "  /         O",
        " /   (_____/",
        " /_____/   U"
      ].join("\n") },
    { id: "bunny", name: "토끼", tag: "동물",
      art: [
        "  (\\ /)",
        " ( . .)",
        " c(\")(\")"
      ].join("\n") },
    { id: "bear", name: "곰돌이", tag: "동물", art: "ʕ•ᴥ•ʔ" },
    { id: "bear-hug", name: "곰돌이 안아줘", tag: "동물", art: "ʕっ•ᴥ•ʔっ" },
    { id: "heart", name: "큰 하트", tag: "기념",
      art: [
        " ♥♥   ♥♥",
        "♥♥♥♥♥♥♥♥♥",
        "♥♥♥♥♥♥♥♥♥",
        " ♥♥♥♥♥♥♥",
        "  ♥♥♥♥♥",
        "   ♥♥♥",
        "    ♥"
      ].join("\n") },
    { id: "heart-sparkle", name: "반짝 하트", tag: "기념", art: "♡♥♡♥♡" },
    { id: "star", name: "별", tag: "기념",
      art: [
        "    ★",
        "   ★★★",
        "  ★★★★★",
        " ★★★★★★★",
        "    │"
      ].join("\n") },
    { id: "crown", name: "왕관", tag: "기념",
      art: [
        "  ♛   ♛   ♛",
        "   ╲  │  ╱",
        "    ╲ │ ╱",
        "     ╲│╱",
        "   ╭─────╮",
        "   ╰─────╯"
      ].join("\n") },
    { id: "cake", name: "축하 케이크", tag: "기념",
      art: [
        "    *    *    *",
        "    |    |    |",
        " ╭───────────────╮",
        " │  🍓   🍓   🍓 │",
        " ├───────────────┤",
        " │▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│",
        " ╰───────────────╯"
      ].join("\n") },
    { id: "coffee", name: "커피 한 잔", tag: "기념",
      art: [
        "       ( (",
        "        ) )",
        "     ........",
        "     |      |]",
        "     \\      /",
        "      `----'"
      ].join("\n") },
    { id: "table-flip", name: "책상 뒤엎기", tag: "표정", art: "(╯°□°）╯︵ ┻━┻" },
    { id: "table-unflip", name: "책상 원위치", tag: "표정", art: "┬─┬ノ( º _ ºノ)" },
    { id: "shrug", name: "어쩔 수 없지", tag: "표정", art: "¯\\_(ツ)_/¯" },
    { id: "joy", name: "신남", tag: "표정", art: "o(≧▽≦)o" },
    { id: "cheer", name: "만세", tag: "표정", art: "٩(◕‿◕)۶" },
    { id: "fighting", name: "파이팅", tag: "표정", art: "(ง •̀_•́)ง" },
    { id: "thumbs", name: "엄지 척", tag: "표정", art: "ദ്ദി ˉ͈̀꒳ˉ͈́ )✧" },
    { id: "hug", name: "안아줘", tag: "표정", art: "(づ｡◕‿‿◕｡)づ" },
    { id: "lenny", name: "씩 웃음", tag: "표정", art: "( ͡° ͜ʖ ͡°)" },
    { id: "love", name: "하트 눈", tag: "표정", art: "(｡♥‿♥｡)" },
    { id: "bow", name: "인사", tag: "표정", art: "(￣▽￣)ノ" },
    { id: "arrow-line", name: "화살표 장식", tag: "장식", art: "→→→→→→→→→" },
    { id: "arrow-bar", name: "화살표 구분선", tag: "장식", art: "➤ ━━━━━━━▶" },
    { id: "sparkle", name: "반짝이 장식", tag: "장식", art: "✨｡･:*:･ﾟ★,｡･:*:･ﾟ☆" },
    { id: "divider", name: "구분선 장식", tag: "장식", art: "·:*¨¨*:·." }
  ];

  function initArts() {
    var grid = document.getElementById("artGrid");
    if (!grid) return;
    TEXT_ARTS.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "art-card";
      card.setAttribute("data-art-id", item.id);

      var head = document.createElement("div");
      head.className = "art-card-head";
      var name = document.createElement("h3");
      name.className = "art-name";
      name.textContent = item.name;
      var tag = document.createElement("span");
      tag.className = "art-tag";
      tag.textContent = item.tag;
      head.appendChild(name);
      head.appendChild(tag);

      var wrap = document.createElement("div");
      wrap.className = "art-pre-wrap";
      var pre = document.createElement("pre");
      pre.className = "art-pre";
      pre.setAttribute("aria-label", item.name + " 텍스트 아트");
      pre.textContent = item.art;
      wrap.appendChild(pre);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn sm art-copy-btn";
      btn.setAttribute("data-art-id", item.id);
      btn.setAttribute("aria-label", item.name + " 복사");
      btn.textContent = "복사";
      btn.addEventListener("click", function () {
        Clip.copyText(item.art).then(function (ok) {
          if (ok) flash(btn, "「" + item.name + "」 복사 완료!");
          else Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
        });
      });

      card.appendChild(head);
      card.appendChild(wrap);
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPhoto();
    initBanner();
    initArts();
  });
})();
