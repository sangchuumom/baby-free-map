/* 36개월 미만 무료입장 · 전국 아이랑 갈 곳 — 앱 로직 */
(function () {
  "use strict";

  var META = window.BABY_FREE_META;
  var PLACES = window.BABY_FREE_PLACES || [];
  var TYPE_COLOR = { "실내": "#C97B89", "야외": "#D99371", "실내+야외": "#9B7E91" };
  var TYPE_CLASS = { "실내": "t-indoor", "야외": "t-outdoor", "실내+야외": "t-both" };
  var FAC_LABELS = [
    { key: "nursing", label: "수유실", short: "수유실" },
    { key: "diaper", label: "기저귀 교환대", short: "기저귀" },
    { key: "stroller", label: "유모차 대여", short: "유모차" }
  ];
  var CHEAP_LIMIT = 10000;
  var VISIT_PREFIX = "bfm.visited.v1.";

  var state = {
    region: "전국",
    space: null,           // "실내" | "야외" | "실내+야외" | null
    amenities: {},         // { nursing: true, ... }
    query: "",
    view: "map",
    selectedId: null
  };

  var map = null;
  var markerLayer = null;
  var markers = {};        // id -> { marker, place }
  var lastFocused = null;
  var toastTimer = null;

  var $ = function (id) { return document.getElementById(id); };

  var els = {
    visitCount: $("visitCount"),
    visitCountHero: $("visitCountHero"),
    heroTotal: $("heroTotal"),
    heroDescTotal: $("heroDescTotal"),
    searchInput: $("searchInput"),
    btnMapView: $("btnMapView"),
    btnListView: $("btnListView"),
    regionChips: $("regionChips"),
    spaceChips: $("spaceChips"),
    amenityChips: $("amenityChips"),
    resultCount: $("resultCount"),
    resetFilters: $("resetFilters"),
    mapWrap: $("mapWrap"),
    listView: $("listView"),
    listGrid: $("listGrid"),
    emptyState: $("emptyState"),
    emptyReset: $("emptyReset"),
    sheet: $("sheet"),
    sheetBody: $("sheetBody"),
    sheetBackdrop: $("sheetBackdrop"),
    toast: $("toast"),
    btnCopyBar: $("btnCopyBar"),
    btnShareFooter: $("btnShareFooter"),
    btnCopyFooter: $("btnCopyFooter")
  };

  /* ───────── helpers ───────── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function won(n) { return Number(n || 0).toLocaleString("ko-KR"); }
  function typeClass(t) { return TYPE_CLASS[t] || "t-both"; }
  function typeColor(t) { return TYPE_COLOR[t] || "#C97B89"; }

  function isVisited(id) {
    try { return localStorage.getItem(VISIT_PREFIX + id) === "1"; } catch (e) { return false; }
  }
  function setVisited(id, on) {
    try {
      if (on) localStorage.setItem(VISIT_PREFIX + id, "1");
      else localStorage.removeItem(VISIT_PREFIX + id);
    } catch (e) { /* 저장 불가 환경이면 조용히 무시 */ }
  }
  function visitedCount() {
    var n = 0;
    for (var i = 0; i < PLACES.length; i++) if (isVisited(PLACES[i].id)) n++;
    return n;
  }
  function updateVisitCount() {
    var txt = "다녀온 곳 " + visitedCount() + "/" + PLACES.length;
    if (els.visitCount) els.visitCount.textContent = txt;
    if (els.visitCountHero) els.visitCountHero.textContent = txt;
  }

  function naverSearchUrl(q) { return "https://map.naver.com/p/search/" + encodeURIComponent(q); }
  function kakaoSearchUrl(q) { return "https://map.kakao.com/link/search/" + encodeURIComponent(q); }
  function kakaoRouteUrl(p) {
    return "https://map.kakao.com/link/to/" + encodeURIComponent(p.searchQuery || p.name) + "," + p.lat + "," + p.lng;
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove("is-show"); }, 2200);
  }

  /* ───────── query param ───────── */
  function normalizeRegion(raw) {
    if (!raw) return null;
    var key = String(raw).trim();
    var alias = META.regionAlias || {};
    if (alias[key]) return alias[key];
    // URL 인코딩이 한 번 더 된 경우 대비
    try {
      var dec = decodeURIComponent(key);
      if (alias[dec]) return alias[dec];
      if (dec === "전국") return "전국";
    } catch (e) { /* ignore */ }
    if (key === "전국") return "전국";
    return null;
  }
  function readRegionFromUrl() {
    try {
      var params = new URLSearchParams(location.search);
      var r = normalizeRegion(params.get("region"));
      if (r) return r;
    } catch (e) { /* ignore */ }
    return "전국";
  }
  function shareUrl() {
    var base = location.origin + location.pathname;
    return state.region === "전국" ? base : base + "?region=" + encodeURIComponent(state.region);
  }
  function syncUrl() {
    try {
      var url = shareUrl();
      history.replaceState(null, "", url);
    } catch (e) { /* ignore */ }
  }

  /* ───────── filters ───────── */
  function filtered() {
    var q = state.query.trim().toLowerCase();
    return PLACES.filter(function (p) {
      if (state.region !== "전국" && p.region !== state.region) return false;
      if (state.space && p.type !== state.space) return false;
      if (state.amenities.nursing && !p.facilities.nursing) return false;
      if (state.amenities.diaper && !p.facilities.diaper) return false;
      if (state.amenities.stroller && !p.facilities.stroller) return false;
      if (state.amenities.cheap && !(Number(p.guardianAdult) <= CHEAP_LIMIT)) return false;
      if (q) {
        var hay = [p.name, p.area, p.region, p.type, p.freeTitle, p.searchQuery].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }
  function hasActiveFilter() {
    return state.region !== "전국" || !!state.space || Object.keys(state.amenities).length > 0 || state.query.trim() !== "";
  }

  /* ───────── chips ───────── */
  function buildChips() {
    // 지역
    var regionNames = ["전국"].concat(META.regions);
    els.regionChips.querySelectorAll(".chip").forEach(function (n) { n.remove(); });
    regionNames.forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip region";
      b.dataset.region = name;
      b.textContent = name;
      b.addEventListener("click", function () {
        setRegion(name, { fit: true, animate: true });
      });
      els.regionChips.appendChild(b);
    });

    // 공간
    els.spaceChips.querySelectorAll(".chip").forEach(function (n) { n.remove(); });
    META.spaces.forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip space";
      b.dataset.value = name;
      b.innerHTML = '<span class="swatch" style="background:' + typeColor(name) + '"></span>' + esc(name);
      b.addEventListener("click", function () {
        state.space = (state.space === name) ? null : name;
        renderChips();
        applyFilters({ fromFilter: true, singleZoom: true });
      });
      els.spaceChips.appendChild(b);
    });

    // 편의
    els.amenityChips.querySelectorAll(".chip").forEach(function (n) { n.remove(); });
    META.amenities.forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip amenity";
      b.dataset.key = a.key;
      b.textContent = a.label;
      b.addEventListener("click", function () {
        if (state.amenities[a.key]) delete state.amenities[a.key];
        else state.amenities[a.key] = true;
        renderChips();
        applyFilters({ fromFilter: true, singleZoom: true });
      });
      els.amenityChips.appendChild(b);
    });
  }

  function renderChips() {
    els.regionChips.querySelectorAll(".chip").forEach(function (c) {
      var on = c.dataset.region === state.region;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    els.spaceChips.querySelectorAll(".chip").forEach(function (c) {
      var on = state.space === c.dataset.value;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    els.amenityChips.querySelectorAll(".chip").forEach(function (c) {
      var on = !!state.amenities[c.dataset.key];
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ───────── map ───────── */
  function pinIconHtml(p) {
    var c = typeColor(p.type);
    var v = isVisited(p.id);
    return '<div class="pin" style="--c:' + c + '">' +
      '<svg viewBox="0 0 34 44" width="34" height="44" aria-hidden="true">' +
      '<path d="M17 1.6C8.4 1.6 1.6 8.4 1.6 17c0 11 15.4 25.4 15.4 25.4S32.4 28 32.4 17C32.4 8.4 25.6 1.6 17 1.6z" fill="' + c + '" stroke="#fff" stroke-width="2.6"/>' +
      '<circle cx="17" cy="16.6" r="5.6" fill="#fff"/>' +
      "</svg>" +
      (v ? '<span class="pin-check" aria-hidden="true">✓</span>' : "") +
      "</div>";
  }

  function initMap() {
    if (typeof L === "undefined") {
      $("map").innerHTML = '<div style="padding:24px;font-size:14px;color:#7b6968">지도를 불러오지 못했어요. 잠시 후 다시 열어 주세요.</div>';
      return;
    }
    map = L.map("map", {
      center: [36.3, 127.8],
      zoom: 7,
      minZoom: 6,
      maxZoom: 17,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true
    });
    map.setMaxBounds(L.latLngBounds([[31.2, 122.0], [40.6, 133.8]]));

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);

    markerLayer = L.layerGroup().addTo(map);

    // 범례 (지도 위)
    var legendControl = L.control({ position: "bottomleft" });
    legendControl.onAdd = function () {
      var div = L.DomUtil.create("div", "map-legend");
      div.innerHTML =
        '<span><i style="background:#C97B89"></i>실내</span>' +
        '<span><i style="background:#D99371"></i>야외</span>' +
        '<span><i style="background:#9B7E91"></i>실내+야외</span>';
      L.DomEvent.disableClickPropagation(div);
      return div;
    };
    legendControl.addTo(map);

    // 모든 핀 생성
    PLACES.forEach(function (p) {
      var marker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: "pin-wrap",
          html: pinIconHtml(p),
          iconSize: [34, 44],
          iconAnchor: [17, 42]
        }),
        title: p.name,
        alt: p.name + " (" + p.region + " · " + p.type + ")",
        keyboard: true,
        riseOnHover: true
      });
      marker.on("click", function () { handleMarkerClick(p); });
      markers[p.id] = { marker: marker, place: p };
    });
  }

  function overlappingPins(p) {
    if (!map || !markerLayer) return 0;
    var pt = map.latLngToContainerPoint([p.lat, p.lng]);
    var n = 0;
    markerLayer.eachLayer(function (m) {
      var ll = m.getLatLng();
      if (Math.abs(ll.lat - p.lat) < 1e-9 && Math.abs(ll.lng - p.lng) < 1e-9) return;
      if (pt.distanceTo(map.latLngToContainerPoint(ll)) < 30) n++;
    });
    return n;
  }

  function handleMarkerClick(p) {
    if (overlappingPins(p) > 0) {
      // 핀이 겹쳐 있을 때는 잘못 누르지 않도록 먼저 확대
      focusPlaceOnMap(p, Math.min(map.getZoom() + 2, 15));
      toast("핀이 겹쳐 있어 확대했어요. 한 번 더 눌러 주세요.");
      return;
    }
    selectPlace(p.id);
  }

  function refreshMarkerIcons() {
    if (!map) return;
    Object.keys(markers).forEach(function (id) {
      var m = markers[id];
      var el = m.marker.getElement();
      var isSel = state.selectedId === id;
      m.marker.setIcon(L.divIcon({
        className: "pin-wrap" + (isSel ? " is-selected" : "") + (isVisited(id) ? " is-visited" : ""),
        html: pinIconHtml(m.place),
        iconSize: [34, 44],
        iconAnchor: [17, 42]
      }));
      m.marker.setZIndexOffset(isSel ? 1000 : 0);
    });
  }

  function drawMarkers(list) {
    if (!map) return;
    markerLayer.clearLayers();
    list.forEach(function (p) {
      if (markers[p.id]) markerLayer.addLayer(markers[p.id].marker);
    });
    refreshMarkerIcons();
  }

  function fitToList(list, opts) {
    if (!map || !list.length) return;
    opts = opts || {};
    var pts = list.map(function (p) { return [p.lat, p.lng]; });
    if (pts.length === 1) {
      map.setView(pts[0], 12, { animate: !!opts.animate });
      return;
    }
    var bounds = L.latLngBounds(pts);
    map.fitBounds(bounds, {
      padding: [42, 42],
      maxZoom: opts.maxZoom || 11,
      animate: !!opts.animate
    });
  }

  function focusPlaceOnMap(p, zoomOverride) {
    if (!map) return;
    var z = zoomOverride || Math.max(map.getZoom(), 11);
    var pt = map.project([p.lat, p.lng], z);
    var wide = window.innerWidth >= 900;
    if (wide) {
      pt = pt.add([200, 0]);      // 핀이 카드 왼쪽으로 보이게 중심을 오른쪽으로
    } else {
      pt = pt.add([0, 150]);      // 핀이 바텀시트 위로 보이게 중심을 아래로
    }
    map.flyTo(map.unproject(pt, z), z, { duration: 0.45 });
  }

  /* ───────── list ───────── */
  function facPillHtml(p) {
    return FAC_LABELS.map(function (f) {
      var ok = !!(p.facilities && p.facilities[f.key]);
      return '<span class="fac-pill' + (ok ? "" : " no") + '">' + esc(f.short) + (ok ? "" : " 미확인") + "</span>";
    }).join("");
  }

  function renderList(list) {
    if (!list.length) {
      els.listGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;
    els.listGrid.innerHTML = list.map(function (p) {
      var v = isVisited(p.id);
      return (
        '<article class="card" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="' + esc(p.name) + ' 무료 조건과 시설 보기">' +
          '<div class="card-top">' +
            '<span class="badge ' + typeClass(p.type) + '">' + esc(p.type) + "</span>" +
            '<span class="card-area">' + esc(p.region) + " · " + esc(p.area) + "</span>" +
            '<button type="button" class="visit-toggle' + (v ? " is-on" : "") + '" data-visit="' + esc(p.id) + '" aria-pressed="' + (v ? "true" : "false") + '" aria-label="' + esc(p.name) + ' 다녀온 곳 체크">' + (v ? "✓ 다녀왔어요" : "+ 다녀왔어요") + "</button>" +
          "</div>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="card-free"><span class="tag-free">36개월 미만</span>' + esc(p.freeTitle) + "</p>" +
          '<p class="card-fee">' + esc(p.guardianFee) + "</p>" +
          '<div class="card-facs">' + facPillHtml(p) + "</div>" +
          '<p class="card-more">무료 조건·유아시설 자세히 보기 →</p>' +
        "</article>"
      );
    }).join("");
  }

  /* ───────── apply ───────── */
  function applyFilters(opts) {
    opts = opts || {};
    var list = filtered();
    var regionText = state.region;
    els.resultCount.innerHTML = "<b>" + list.length + "</b>곳 · " + esc(regionText);
    els.resetFilters.hidden = !hasActiveFilter();

    drawMarkers(list);
    renderList(list);

    if (state.selectedId && !list.some(function (p) { return p.id === state.selectedId; })) {
      closeSheet();
    }

    if (opts.singleZoom && list.length === 1 && state.view === "map") {
      if (map) map.setView([list[0].lat, list[0].lng], 12, { animate: true });
    }
    if (opts.fit && state.view === "map") fitToList(list, { animate: opts.animate !== false, maxZoom: state.region === "전국" ? 7 : 13 });
    if (state.view === "map" && map) {
      setTimeout(function () { map.invalidateSize(); }, 60);
    }
  }

  function setRegion(region, opts) {
    state.region = region;
    renderChips();
    applyFilters({ fromFilter: true, fit: opts && opts.fit, animate: opts && opts.animate });
    syncUrl();
  }

  function resetFilters() {
    state.region = "전국";
    state.space = null;
    state.amenities = {};
    state.query = "";
    els.searchInput.value = "";
    renderChips();
    applyFilters({ fromFilter: true, fit: true, animate: true });
    syncUrl();
  }

  /* ───────── view toggle ───────── */
  function setView(view) {
    state.view = view;
    var isMap = view === "map";
    els.mapWrap.classList.toggle("is-hidden", !isMap);
    els.listView.hidden = isMap;
    els.btnMapView.classList.toggle("is-on", isMap);
    els.btnListView.classList.toggle("is-on", !isMap);
    els.btnMapView.setAttribute("aria-selected", isMap ? "true" : "false");
    els.btnListView.setAttribute("aria-selected", isMap ? "false" : "true");
    if (isMap && map) {
      setTimeout(function () {
        map.invalidateSize();
        fitToList(filtered(), { animate: false, maxZoom: state.region === "전국" ? 7 : 13 });
      }, 70);
    }
  }

  /* ───────── sheet ───────── */
  function facItemHtml(p, f) {
    var ok = !!(p.facilities && p.facilities[f.key]);
    var note = (p.facilityNotes && p.facilityNotes[f.key]) || "";
    return (
      '<li class="fac-item ' + (ok ? "ok" : "no") + '">' +
        '<span class="fac-ico" aria-hidden="true">' + (ok ? "✓" : "–") + "</span>" +
        "<div>" +
          '<p class="fac-name">' + esc(f.label) + (ok ? "" : ' <em>공식 안내 미확인</em>') + "</p>" +
          (note ? '<p class="fac-note">' + esc(note) + "</p>" : "") +
        "</div>" +
      "</li>"
    );
  }

  function sheetHtml(p) {
    var v = isVisited(p.id);
    var q = p.searchQuery || p.name;
    var checked = p.checkedAt || META.checkedAt;
    return (
      '<div class="sheet-head">' +
        '<div class="sheet-badges">' +
          '<span class="badge ' + typeClass(p.type) + '">' + esc(p.type) + "</span>" +
          '<span class="sheet-area">' + esc(p.region) + " · " + esc(p.area) + "</span>" +
        "</div>" +
        '<button type="button" class="sheet-close" id="sheetClose" aria-label="닫기">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        "</button>" +
      "</div>" +
      '<h2 id="sheetTitle">' + esc(p.name) + "</h2>" +

      '<section class="block block-free">' +
        '<p class="block-label">36개월 미만 무료 조건</p>' +
        '<p class="block-strong">' + esc(p.freeTitle) + "</p>" +
        '<p class="block-text">' + esc(p.freeDetail) + "</p>" +
      "</section>" +

      '<section class="block">' +
        '<p class="block-label">보호자 요금</p>' +
        '<p class="block-text only">' + esc(p.guardianFee) + "</p>" +
      "</section>" +

      '<section class="block">' +
        '<p class="block-label">확인된 유아시설</p>' +
        '<ul class="fac-list">' +
          FAC_LABELS.map(function (f) { return facItemHtml(p, f); }).join("") +
        "</ul>" +
      "</section>" +

      (p.tip ? '<p class="tip"><b>방문 팁</b> · ' + esc(p.tip) + "</p>" : "") +

      '<button type="button" class="visit-btn' + (v ? " is-on" : "") + '" id="sheetVisit" aria-pressed="' + (v ? "true" : "false") + '">' +
        '<span class="stamp" aria-hidden="true">' + (v ? "✓" : "+") + "</span>" +
        (v ? "다녀온 곳으로 저장됨" : "다녀온 곳으로 체크하기") +
      "</button>" +

      '<section class="links" aria-label="링크">' +
        '<a class="link-primary" href="' + esc(p.officialUrl) + '" target="_blank" rel="noopener">' + esc(p.officialLabel || "공식 안내 보기") + " ↗</a>" +
        '<div class="link-grid">' +
          '<a class="naver" href="' + esc(naverSearchUrl(q)) + '" target="_blank" rel="noopener">네이버지도로 찾기</a>' +
          '<a class="kakao" href="' + esc(kakaoSearchUrl(q)) + '" target="_blank" rel="noopener">카카오맵으로 찾기</a>' +
          '<a class="kakao wide" href="' + esc(kakaoRouteUrl(p)) + '" target="_blank" rel="noopener">카카오맵 길찾기 열기 →</a>' +
        "</div>" +
      "</section>" +

      '<p class="checked">🕒 ' + esc(checked) + " 확인 · 방문 전 공식 홈페이지에서 최신 요금·운영을 확인해 주세요</p>" +

      '<aside class="blog-cta">' +
        "<p>다녀온 후기·육아 팁은 블로그에 모아뒀어요 →</p>" +
        '<a href="' + esc(META.blogUrl) + '" target="_blank" rel="noopener">블로그에서 더 보기</a>' +
      "</aside>"
    );
  }

  function openSheetFor(place) {
    els.sheetBody.innerHTML = sheetHtml(place);
    els.sheet.setAttribute("aria-hidden", "false");
    els.sheet.classList.add("is-open");
    if (window.innerWidth < 900) {
      els.sheetBackdrop.classList.add("is-show");
    }
    var closeBtn = $("sheetClose");
    if (closeBtn && window.innerWidth < 900) closeBtn.focus({ preventScroll: true });
    els.sheet.scrollTop = 0;
  }

  function closeSheet() {
    if (!state.selectedId && !els.sheet.classList.contains("is-open")) return;
    state.selectedId = null;
    els.sheet.classList.remove("is-open");
    els.sheet.setAttribute("aria-hidden", "true");
    els.sheetBackdrop.classList.remove("is-show");
    refreshMarkerIcons();
    if (lastFocused && typeof lastFocused.focus === "function") {
      try { lastFocused.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
  }

  function selectPlace(id, opts) {
    var p = PLACES.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocused = document.activeElement;
    state.selectedId = id;
    openSheetFor(p);
    refreshMarkerIcons();
    if (state.view === "map" && map && !(opts && opts.noPan)) {
      focusPlaceOnMap(p);
    }
  }

  function toggleVisited(id) {
    var on = !isVisited(id);
    setVisited(id, on);
    updateVisitCount();
    refreshMarkerIcons();
    // 열려 있는 시트가 이 장소면 버튼 상태 갱신
    if (state.selectedId === id) {
      var p = PLACES.filter(function (x) { return x.id === id; })[0];
      if (p) {
        var btn = $("sheetVisit");
        if (btn) {
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
          btn.innerHTML = '<span class="stamp" aria-hidden="true">' + (on ? "✓" : "+") + "</span>" + (on ? "다녀온 곳으로 저장됨" : "다녀온 곳으로 체크하기");
        }
      }
    }
    // 목록 카드 버튼 갱신
    els.listGrid.querySelectorAll('[data-visit="' + id + '"]').forEach(function (b) {
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "✓ 다녀왔어요" : "+ 다녀왔어요";
    });
    toast(on ? "다녀온 곳으로 체크했어요 ✓" : "체크를 해제했어요");
  }

  /* ───────── share ───────── */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyShareLink() {
    var url = shareUrl();
    copyText(url).then(function (ok) {
      toast(ok ? "공유 링크를 복사했어요!" : "링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요.");
    });
  }
  function shareMap() {
    var url = shareUrl();
    if (navigator.share) {
      navigator.share({
        title: META.title,
        text: "이번 주말 어디 가지? 36개월 미만 아기 무료입장 가능한 전국 지도",
        url: url
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copyShareLink();
      });
      return;
    }
    copyShareLink();
  }

  /* ───────── events ───────── */
  function bindEvents() {
    els.searchInput.addEventListener("input", function () {
      state.query = els.searchInput.value;
      applyFilters({ fromFilter: true, singleZoom: true });
    });

    els.btnMapView.addEventListener("click", function () { setView("map"); });
    els.btnListView.addEventListener("click", function () { setView("list"); });

    els.resetFilters.addEventListener("click", resetFilters);
    els.emptyReset.addEventListener("click", resetFilters);

    // 목록 카드 클릭 / 다녀온 체크
    els.listGrid.addEventListener("click", function (e) {
      var visitBtn = e.target.closest("[data-visit]");
      if (visitBtn) {
        e.stopPropagation();
        toggleVisited(visitBtn.getAttribute("data-visit"));
        return;
      }
      var card = e.target.closest(".card");
      if (card) {
        selectPlace(card.getAttribute("data-id"), { noPan: true });
      }
    });
    els.listGrid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest(".card");
      if (card && e.target === card) {
        e.preventDefault();
        selectPlace(card.getAttribute("data-id"), { noPan: true });
      }
    });

    // 시트 내부 클릭
    els.sheetBody.addEventListener("click", function (e) {
      if (e.target.closest("#sheetClose")) { closeSheet(); return; }
      if (e.target.closest("#sheetVisit")) {
        if (state.selectedId) toggleVisited(state.selectedId);
        return;
      }
    });

    els.sheetBackdrop.addEventListener("click", closeSheet);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
    });

    els.btnCopyBar.addEventListener("click", copyShareLink);
    els.btnCopyFooter.addEventListener("click", copyShareLink);
    els.btnShareFooter.addEventListener("click", shareMap);

    // 화면 폭이 바뀌면(데스크톱↔모바일) 배경/포커스 정리
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) els.sheetBackdrop.classList.remove("is-show");
      else if (els.sheet.classList.contains("is-open")) els.sheetBackdrop.classList.add("is-show");
      if (map) map.invalidateSize();
    });
  }

  /* ───────── init ───────── */
  function init() {
    if (els.heroTotal) els.heroTotal.textContent = String(PLACES.length);
    if (els.heroDescTotal) els.heroDescTotal.textContent = String(PLACES.length);
    updateVisitCount();

    buildChips();

    var initialRegion = readRegionFromUrl();
    state.region = initialRegion;
    renderChips();

    initMap();
    bindEvents();

    // 초기 렌더: 지역 파라미터가 있으면 그 지역에 fitBounds
    var list = filtered();
    drawMarkers(list);
    renderList(list);
    els.resultCount.innerHTML = "<b>" + list.length + "</b>곳 · " + esc(state.region);
    els.resetFilters.hidden = !hasActiveFilter();

    if (map) {
      // 레이아웃이 잡힌 뒤 fit
      setTimeout(function () {
        map.invalidateSize();
        fitToList(list, { animate: false, maxZoom: initialRegion === "전국" ? 7 : 13 });
      }, 80);
    }

    // 테스트·디버그용 핸들 (화면에는 노출되지 않음)
    window.__babyFreeMap = {
      getMap: function () { return map; },
      state: state,
      places: PLACES,
      filtered: filtered
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
