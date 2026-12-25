/* 방문자 카운터: 헤더에 오늘 · 이번 달 · 누적을 아주 작게 표시 (KST 기준, 하루 1회 집계) */
(function () {
  "use strict";

  var API_BASE = "https://ascii-visit-counter.nm21205.workers.dev";
  var STORE_PREFIX = "ascii_pe_kr_visited_";
  var KST_MS = 9 * 60 * 60 * 1000;

  function pad2(n) { return n < 10 ? "0" + n : String(n); }

  function kstDayKey() {
    var d = new Date(Date.now() + KST_MS);
    return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate());
  }

  function fmt(n) {
    var v = Number(n);
    if (!isFinite(v)) return "-";
    try { return v.toLocaleString("ko-KR"); } catch (e) { return String(v); }
  }

  /* localStorage 우선, 막혀 있으면 sessionStorage 사용 */
  function getStorage() {
    try {
      var s = window.localStorage;
      var t = "__vc_test__";
      s.setItem(t, "1");
      s.removeItem(t);
      return s;
    } catch (e) {}
    try {
      var ss = window.sessionStorage;
      var tt = "__vc_test__";
      ss.setItem(tt, "1");
      ss.removeItem(tt);
      return ss;
    } catch (e2) {}
    return null;
  }

  function cleanupOldKeys(storage, currentKey) {
    try {
      var remove = [];
      for (var i = 0; i < storage.length; i++) {
        var k = storage.key(i);
        if (k && k.indexOf(STORE_PREFIX) === 0 && k !== currentKey) remove.push(k);
      }
      for (var j = 0; j < remove.length; j++) storage.removeItem(remove[j]);
    } catch (e) {}
  }

  function buildBadge() {
    var el = document.createElement("div");
    el.className = "visit-counter is-loading";
    el.id = "visitCounter";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-label", "방문자 수");
    el.innerHTML =
      '<span class="vc-item"><span class="vc-k">오늘</span> <b class="vc-v" data-vc="today">-</b></span>' +
      '<span class="vc-sep" aria-hidden="true">·</span>' +
      '<span class="vc-item"><span class="vc-k">이번 달</span> <b class="vc-v" data-vc="month">-</b></span>' +
      '<span class="vc-sep" aria-hidden="true">·</span>' +
      '<span class="vc-item"><span class="vc-k">누적</span> <b class="vc-v" data-vc="total">-</b></span>';
    return el;
  }

  function setValue(badge, name, val) {
    var nodes = badge.querySelectorAll('[data-vc="' + name + '"]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = fmt(val);
  }

  function init() {
    var header = document.querySelector(".site-header .header-inner");
    if (!header || document.getElementById("visitCounter")) return;

    var badge = buildBadge();
    var navToggle = header.querySelector(".nav-toggle");
    if (navToggle && navToggle.parentNode === header) {
      header.insertBefore(badge, navToggle);
    } else {
      header.appendChild(badge);
    }

    function fail() {
      badge.classList.remove("is-loading");
      badge.classList.add("is-error");
    }

    if (typeof window.fetch !== "function") { fail(); return; }

    var dayKey = kstDayKey();
    var storeKey = STORE_PREFIX + dayKey;
    var storage = getStorage();
    var seenToday = false;
    if (storage) {
      try { seenToday = storage.getItem(storeKey) === "1"; } catch (e) { seenToday = false; }
    }

    /* 오늘 처음 방문이면 /api/visit(증가), 이미 셌으면 /api/stats(조회만) */
    var url = API_BASE + (seenToday ? "/api/stats" : "/api/visit");

    window.fetch(url, { method: "GET", mode: "cors", credentials: "omit", cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("http " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || data.ok !== true) throw new Error("bad payload");
        setValue(badge, "today", data.today);
        setValue(badge, "month", data.month);
        setValue(badge, "total", data.total);
        badge.classList.remove("is-loading");
        if (storage) {
          var key = STORE_PREFIX + (data.day || dayKey);
          if (!seenToday || key !== storeKey) {
            try { storage.setItem(key, "1"); } catch (e) {}
          }
          cleanupOldKeys(storage, key);
        }
      })
      .catch(fail);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
