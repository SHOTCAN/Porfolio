/* Ruang "Situs web" untuk portofolio Baldy.
   Halaman ini hasil build Next.js. Bagian ini dipasang setelah React selesai
   hydrate, supaya React tidak menghapusnya. Kalau nanti dipindah ke kode
   sumber, cukup jadikan komponen biasa dan hapus file ini. */
(function () {
  "use strict";

  var SITUS = [
    {
      id: "bmp",
      nama: "Benteng Mas Perkasa",
      domain: "bentengmasperkasa.com",
      url: "https://bentengmasperkasa.com",
      desktop: 5,
      hp: 5,
      teks: "Situs distributor pompa dan plumbing. Beranda, layanan, merek, sampai kategori produk saya susun supaya pengunjung cepat menemukan yang dicari.",
      peran: ["UI/UX", "Tata letak", "Responsif"]
    },
    {
      id: "emx",
      nama: "Emaux",
      domain: "emaux.bentengmasperkasa.com",
      url: "https://emaux.bentengmasperkasa.com",
      desktop: 4,
      hp: 4,
      teks: "Situs produk Emaux untuk kolam renang, bagian dari Benteng Mas Perkasa. Produk unggulan tampil di depan, katalog dan service center gampang dijangkau.",
      peran: ["UI/UX", "Katalog produk", "Responsif"]
    },
    {
      id: "gti",
      nama: "Gemilang Tirta Internusa",
      domain: "gemilangtirtainternusa.com",
      url: "https://gemilangtirtainternusa.com",
      desktop: 4,
      hp: 4,
      teks: "Situs korporat dengan pilihan bahasa, untuk perusahaan yang membawa merek teknologi air internasional ke pasar Indonesia.",
      peran: ["UI/UX", "Situs korporat", "Responsif"]
    }
  ];

  var JEDA = 2800; // ms per halaman
  // alamat gambar mengikuti letak file ini, jadi tetap jalan di pratinjau
  var AKAR = (function () {
    var sc = document.currentScript;
    var src = sc && sc.src ? sc.src : "/tambahan/web-proyek.js";
    return src.replace(/tambahan\/web-proyek\.js.*$/, "");
  })();
  var GAMBAR = AKAR + "img/web/";
  var ID = "web";

  function gerakNyala() {
    if (document.documentElement.dataset.motion === "off") return false;
    return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  function judul(baris) {
    var maks = 0;
    var isi = baris.map(function (b) {
      maks = Math.max(maks, b.length);
      return '<span class="Title-module__BRtNvW__line" aria-hidden="true">' +
        b.split("").map(function (c) {
          return '<span class="Title-module__BRtNvW__char">' + (c === " " ? "&nbsp;" : c) + "</span>";
        }).join("") + "</span>";
    }).join("");
    return '<div class="Title-module__BRtNvW__wrap" style="--size:var(--t-room);--chars:' + maks + '">' +
      '<h2 id="web-judul" class="Title-module__BRtNvW__title" aria-label="' + baris.join(" ") + '">' + isi + "</h2></div>";
  }

  var PANAH_KIRI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  var PANAH_KANAN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function buatRuang() {
    var s = el("section", { id: ID, class: "room wb-room", "aria-labelledby": "web-judul", "data-tambahan": "web" });
    s.innerHTML =
      '<div class="wrap wb-wrap">' +
        '<header class="SectionHead-module__2X-kyG__head">' + judul(["Situs", "web"]) +
          '<div class="SectionHead-module__2X-kyG__side">' +
            '<p class="SectionHead-module__2X-kyG__jenis">UI/UX &amp; tata letak situs perusahaan</p>' +
            '<p class="lede">Tiga situs perusahaan air dan pompa. Saya merancang tampilan dan alurnya, lalu memastikan semuanya tetap rapi di layar HP.</p>' +
          "</div>" +
        "</header>" +
        '<div class="wb-grid">' +
          '<div class="wb-stage">' +
            '<div class="wb-devices" data-ganti="0">' +
              '<div class="wb-laptop"><div class="wb-lid"><div class="wb-screen" data-layar="desktop"><div class="wb-track"></div><div class="wb-veil"></div></div></div><div class="wb-base"></div></div>' +
              '<div class="wb-phone"><div class="wb-phone-body"><i></i><i></i><div class="wb-screen" data-layar="hp"><div class="wb-track"></div><div class="wb-veil"></div></div></div></div>' +
            "</div>" +
            '<div class="wb-ctl">' +
              '<button type="button" class="ctl" data-aksi="mundur" aria-label="Halaman sebelumnya">' + PANAH_KIRI + "</button>" +
              '<div class="wb-dots" aria-hidden="true"></div>' +
              '<span class="wb-hal" aria-live="polite"></span>' +
              '<button type="button" class="ctl" data-aksi="maju" aria-label="Halaman berikutnya">' + PANAH_KANAN + "</button>" +
            "</div>" +
          "</div>" +
          '<div class="wb-side">' +
            '<div class="wb-tabs" role="tablist" aria-label="Pilih situs">' +
              SITUS.map(function (x, i) {
                return '<button type="button" role="tab" class="wb-tab" id="wb-tab-' + x.id + '" aria-controls="wb-info" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '"><b>' + x.nama + "</b><small>" + x.domain + "</small></button>";
              }).join("") +
            "</div>" +
            '<div class="wb-info" id="wb-info" role="tabpanel" data-ganti="0"></div>' +
          "</div>" +
        "</div>" +
      "</div>";
    return s;
  }

  function buatUbin() {
    var li = el("li", { class: "wb-tile", "data-tambahan": "web" });
    li.innerHTML =
      '<a href="#' + ID + '" class="Karya-module__GemdwG__tile" data-cursor="Buka">' +
        '<span class="Karya-module__GemdwG__pic">' +
          '<img src="' + GAMBAR + 'emx-d-1.webp" alt="" loading="lazy" decoding="async" draggable="false"/>' +
          '<img src="' + GAMBAR + 'bmp-d-1.webp" alt="" loading="lazy" decoding="async" draggable="false"/>' +
          '<img src="' + GAMBAR + 'gti-d-1.webp" alt="" loading="lazy" decoding="async" draggable="false"/>' +
        "</span>" +
        '<span class="Karya-module__GemdwG__meta">' +
          '<span class="Karya-module__GemdwG__no wb-baru">Baru</span>' +
          '<span class="Karya-module__GemdwG__nama">Situs web</span>' +
          '<span class="Karya-module__GemdwG__jenis">UI/UX untuk tiga situs perusahaan, desktop &amp; HP</span>' +
        "</span>" +
      "</a>";
    return li;
  }

  function hidupkan(ruang) {
    var gerak = gerakNyala();
    ruang.dataset.gerak = gerak ? "1" : "0";

    var devices = ruang.querySelector(".wb-devices");
    var layarD = ruang.querySelector('[data-layar="desktop"]');
    var layarH = ruang.querySelector('[data-layar="hp"]');
    var trackD = layarD.querySelector(".wb-track");
    var trackH = layarH.querySelector(".wb-track");
    var dots = ruang.querySelector(".wb-dots");
    var hal = ruang.querySelector(".wb-hal");
    var info = ruang.querySelector(".wb-info");
    var tabs = Array.prototype.slice.call(ruang.querySelectorAll(".wb-tab"));

    var aktif = 0, halaman = 0, jumlah = 1, timer = 0, terlihat = false, dipilih = false;

    function isiTrack(track, x, jenis, n) {
      track.innerHTML = "";
      for (var i = 1; i <= n; i++) {
        track.appendChild(el("img", {
          src: GAMBAR + x.id + "-" + jenis + "-" + i + ".webp",
          alt: i === 1 ? x.nama + ", tampilan " + (jenis === "d" ? "desktop" : "HP") : "",
          decoding: "async",
          draggable: "false"
        }));
      }
    }

    function geser(track, i, n) {
      track.style.transform = "translateY(" + (-100 * i / n) + "%)";
    }

    function tampilkanHalaman(i, langsung) {
      var x = SITUS[aktif];
      halaman = i;
      [layarD, layarH].forEach(function (l) { l.dataset.pindah = langsung ? "tanpa" : ""; });
      geser(trackD, Math.min(i, x.desktop - 1), x.desktop);
      // HP sedikit terlambat supaya terasa seperti dua perangkat terpisah
      var tunda = langsung || !gerak ? 0 : 260;
      setTimeout(function () { geser(trackH, Math.min(i, x.hp - 1), x.hp); }, tunda);
      hal.textContent = (i + 1) + " / " + jumlah;
      Array.prototype.forEach.call(dots.children, function (d, k) {
        d.dataset.isi = k < i ? "1" : k === i ? "1" : "0";
      });
    }

    function isiInfo(x) {
      info.innerHTML =
        "<h3>" + x.nama + "</h3>" +
        "<p>" + x.teks + "</p>" +
        '<ul class="wb-chips">' + x.peran.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" +
        '<a class="wb-link" href="' + x.url + '" target="_blank" rel="noopener noreferrer">Kunjungi situsnya <span aria-hidden="true">↗</span></a>';
      info.setAttribute("aria-labelledby", "wb-tab-" + x.id);
    }

    function pilihSitus(i, awal) {
      aktif = i;
      var x = SITUS[i];
      jumlah = Math.max(x.desktop, x.hp);
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      function ganti() {
        isiTrack(trackD, x, "d", x.desktop);
        isiTrack(trackH, x, "m", x.hp);
        dots.innerHTML = "";
        for (var k = 0; k < jumlah; k++) dots.appendChild(document.createElement("span"));
        isiInfo(x);
        tampilkanHalaman(0, true);
      }
      if (awal || !gerak) { ganti(); return; }
      devices.dataset.ganti = "1";
      info.dataset.ganti = "1";
      setTimeout(function () {
        ganti();
        requestAnimationFrame(function () {
          devices.dataset.ganti = "0";
          info.dataset.ganti = "0";
        });
      }, 380);
    }

    function maju() {
      if (halaman + 1 < jumlah) { tampilkanHalaman(halaman + 1); return; }
      if (!dipilih) { pilihSitus((aktif + 1) % SITUS.length); return; }
      // kembali ke atas halaman yang sama
      devices.dataset.ganti = "1";
      setTimeout(function () {
        tampilkanHalaman(0, true);
        requestAnimationFrame(function () { devices.dataset.ganti = "0"; });
      }, 380);
    }

    function mundur() {
      if (halaman > 0) tampilkanHalaman(halaman - 1);
      else {
        var p = (aktif - 1 + SITUS.length) % SITUS.length;
        pilihSitus(p);
        var x = SITUS[p];
        setTimeout(function () { tampilkanHalaman(Math.max(x.desktop, x.hp) - 1, true); }, gerak ? 400 : 0);
      }
    }

    function jalan() {
      clearInterval(timer);
      if (!gerak || !terlihat || document.hidden) return;
      timer = setInterval(maju, JEDA);
    }

    function ulangJam() { clearInterval(timer); jalan(); }

    tabs.forEach(function (t, k) {
      t.addEventListener("click", function () {
        dipilih = true;
        if (k !== aktif) pilihSitus(k);
        ulangJam();
      });
      t.addEventListener("keydown", function (e) {
        var arah = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!arah) return;
        e.preventDefault();
        var n = (k + arah + tabs.length) % tabs.length;
        tabs[n].focus();
        tabs[n].click();
      });
    });
    ruang.querySelector('[data-aksi="maju"]').addEventListener("click", function () { dipilih = true; maju(); ulangJam(); });
    ruang.querySelector('[data-aksi="mundur"]').addEventListener("click", function () { dipilih = true; mundur(); ulangJam(); });
    [layarD, layarH].forEach(function (l) {
      l.addEventListener("click", function () { dipilih = true; maju(); ulangJam(); });
    });
    devices.addEventListener("mouseenter", function () { clearInterval(timer); });
    devices.addEventListener("mouseleave", jalan);
    document.addEventListener("visibilitychange", jalan);

    pilihSitus(0, true);

    // muat gambar situs lain diam-diam setelah yang pertama tampil
    setTimeout(function () {
      SITUS.slice(1).forEach(function (x) {
        for (var i = 1; i <= x.desktop; i++) new Image().src = GAMBAR + x.id + "-d-" + i + ".webp";
        for (var j = 1; j <= x.hp; j++) new Image().src = GAMBAR + x.id + "-m-" + j + ".webp";
      });
    }, 4000);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entri) {
        entri.forEach(function (e) {
          terlihat = e.isIntersecting;
          if (terlihat) ruang.dataset.tampil = "1";
          jalan();
        });
      }, { threshold: 0.25 }).observe(ruang.querySelector(".wb-stage"));
    } else {
      ruang.dataset.tampil = "1";
      terlihat = true;
      jalan();
    }
  }

  function ubahLede() {
    var karya = document.getElementById("karya");
    if (!karya) return;
    var w = document.createTreeWalker(karya, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf("Sepuluh proyek") !== -1) n.nodeValue = n.nodeValue.replace("Sepuluh proyek", "Sebelas proyek");
    }
  }

  function pasang() {
    var main = document.getElementById("isi") || document.querySelector("main");
    if (!main) return;
    if (!document.getElementById(ID)) {
      var ruang = buatRuang();
      var karya = document.getElementById("karya");
      if (karya && karya.parentNode === main) main.insertBefore(ruang, karya.nextSibling);
      else main.appendChild(ruang);
      hidupkan(ruang);
    }
    var grid = document.querySelector("#karya ul");
    if (grid && !grid.querySelector(".wb-tile")) grid.insertBefore(buatUbin(), grid.firstChild);
    ubahLede();
  }

  function sudahHydrate(node) {
    if (!node) return false;
    for (var k in node) if (k.indexOf("__reactFiber") === 0) return true;
    return false;
  }

  function tungguReact(cb) {
    var coba = 0;
    (function cek() {
      coba++;
      var main = document.getElementById("isi") || document.querySelector("main");
      var akhir = main && main.lastElementChild;
      if ((sudahHydrate(main) && sudahHydrate(akhir)) || coba > 120) {
        setTimeout(cb, 300);
      } else {
        setTimeout(cek, 100);
      }
    })();
  }

  function jaga() {
    // kalau React sempat menggambar ulang dan bagian ini hilang, pasang lagi
    var main = document.getElementById("isi") || document.querySelector("main");
    if (!main || !("MutationObserver" in window)) return;
    var ulang = 0;
    new MutationObserver(function () {
      if (ulang > 5) return;
      if (!document.getElementById(ID) || !document.querySelector("#karya .wb-tile")) {
        ulang++;
        setTimeout(pasang, 50);
      }
    }).observe(main, { childList: true, subtree: true });
  }

  function mulai() { tungguReact(function () { pasang(); jaga(); }); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai);
  else mulai();
})();
