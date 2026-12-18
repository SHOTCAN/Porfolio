/* Dua tambahan untuk portofolio Baldy:
   1. Ruang "Perangkat": aplikasi yang dikuasai, dengan logo yang bereaksi ke kursor,
      juga ditautkan dari menu dan dari daftar ruang di bagian Kontak.
   2. Foto di bagian Kontak diganti potret dari bagian Profil, lebih besar,
      dengan cincin teks dan empat gaya cetak yang bergantian.
   Halaman ini hasil build Next.js, jadi keduanya dipasang setelah React selesai
   hydrate. Kalau nanti dipindah ke kode sumber, jadikan komponen biasa. */
(function () {
  "use strict";

  var AKAR = (function () {
    var sc = document.currentScript;
    var src = sc && sc.src ? sc.src : "/tambahan/kontak-perangkat.js";
    return src.replace(/tambahan\/kontak-perangkat\.js.*$/, "");
  })();
  var IMG = AKAR + "img/";

  function gerakNyala() {
    if (document.documentElement.dataset.motion === "off") return false;
    return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ---------------- ikon: logo resmi tiap aplikasi ----------------
     Berkas di img/perangkat/. Logo Adobe, Claude dan ChatGPT diambil dari koleksi
     logo CC0 (gilbarbara/logos, lewat @iconify-json/logos); logo AI diletakkan di
     ubin berwarna agar sejajar dengan ubin Adobe. Bentuk logo Gemini dari Simple
     Icons (CC0) dengan gradasi warna Gemini. Semua merek milik pemiliknya masing-masing. */
  function logo(berkas) {
    return '<img src="' + IMG + "perangkat/" + berkas + '.svg" alt="" width="256" height="250" loading="lazy" decoding="async" draggable="false"/>';
  }

  var KELOMPOK = [
    {
      judul: "Adobe Creative Cloud",
      ket: "Alat utama untuk desain, dari vektor sampai cetak.",
      isi: [
        { nama: "Illustrator", ikon: logo("illustrator"), warna: "#FF9A00", teks: "Logo, ilustrasi vektor, dan desain kemasan." },
        { nama: "Photoshop", ikon: logo("photoshop"), warna: "#31A8FF", teks: "Retus foto, komposit, dan materi kampanye gerai." },
        { nama: "After Effects", ikon: logo("after-effects"), warna: "#9999FF", teks: "Motion graphic dan animasi pendek." },
        { nama: "InDesign", ikon: logo("indesign"), warna: "#FF3366", teks: "Tata letak cetak, seperti company profile 16 halaman." }
      ]
    },
    {
      judul: "Kecerdasan buatan",
      ket: "Rekan kerja untuk riset, menulis, dan membuat alat sendiri.",
      isi: [
        { nama: "Claude", ikon: logo("claude"), warna: "#D97757", teks: "Menulis, riset, dan membuat kode untuk alat produksi." },
        { nama: "ChatGPT", ikon: logo("chatgpt"), warna: "#10A37F", teks: "Mencari ide dan menyusun teks dengan cepat." },
        { nama: "Gemini", ikon: logo("gemini"), warna: "#7B6CF0", teks: "Riset dan eksplorasi ide visual." }
      ]
    }
  ];

  function judulRuang(baris, id) {
    var maks = 0;
    var isi = baris.map(function (b) {
      maks = Math.max(maks, b.length);
      return '<span class="Title-module__BRtNvW__line" aria-hidden="true">' +
        b.split("").map(function (c) {
          return '<span class="Title-module__BRtNvW__char">' + (c === " " ? "&nbsp;" : c) + "</span>";
        }).join("") + "</span>";
    }).join("");
    return '<div class="Title-module__BRtNvW__wrap" style="--size:var(--t-room);--chars:' + maks + '">' +
      '<h2 id="' + id + '" class="Title-module__BRtNvW__title" aria-label="' + baris.join(" ") + '">' + isi + "</h2></div>";
  }

  function buatPerangkat() {
    var s = document.createElement("section");
    s.id = "perangkat";
    s.className = "room kp-room";
    s.setAttribute("aria-labelledby", "perangkat-judul");
    s.setAttribute("data-tambahan", "perangkat");
    var nomor = 0;
    s.innerHTML =
      '<div class="wrap">' +
        '<header class="SectionHead-module__2X-kyG__head">' + judulRuang(["Perangkat"], "perangkat-judul") +
          '<div class="SectionHead-module__2X-kyG__side">' +
            '<p class="SectionHead-module__2X-kyG__jenis">Aplikasi yang saya kuasai</p>' +
            '<p class="lede">Alat yang saya pakai setiap hari, dan apa yang saya kerjakan dengannya.</p>' +
          "</div>" +
        "</header>" +
        KELOMPOK.map(function (k) {
          return '<div class="kp-grup">' +
            '<div class="kp-grup-kepala"><h3>' + k.judul + "</h3><p>" + k.ket + "</p></div>" +
            '<ul class="kp-daftar">' +
              k.isi.map(function (a) {
                var i = nomor++;
                return '<li class="kp-kartu" tabindex="0" style="--warna:' + a.warna + ";--urut:" + i + '">' +
                  '<span class="kp-sorot" aria-hidden="true"></span>' +
                  '<span class="kp-ikon">' + a.ikon + "</span>" +
                  '<span class="kp-nama">' + a.nama + "</span>" +
                  '<span class="kp-teks">' + a.teks + "</span>" +
                "</li>";
              }).join("") +
            "</ul></div>";
        }).join("") +
      "</div>";
    return s;
  }

  function hidupkanPerangkat(s) {
    var gerak = gerakNyala();
    s.dataset.gerak = gerak ? "1" : "0";
    var kartu = Array.prototype.slice.call(s.querySelectorAll(".kp-kartu"));
    kartu.forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (gerak) {
          c.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(2) + "deg");
          c.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
        }
      });
      c.addEventListener("pointerleave", function () {
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
      });
      // di layar sentuh: ketuk untuk membuka keterangan
      c.addEventListener("click", function () {
        var buka = c.dataset.buka === "1";
        kartu.forEach(function (o) { o.dataset.buka = "0"; });
        c.dataset.buka = buka ? "0" : "1";
      });
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, ob) {
        en.forEach(function (e) {
          if (e.isIntersecting) { s.dataset.tampil = "1"; ob.disconnect(); }
        });
      }, { threshold: 0.2 }).observe(s);
    } else s.dataset.tampil = "1";
  }

  /* ---------------- foto di Kontak ---------------- */
  var GAYA = [
    { nama: "Warna", el: '<img class="kf-lapis" src="' + IMG + 'profil/potret.webp" alt="Potret Baldyas Satrio Albani" width="1157" height="998" loading="lazy" decoding="async" draggable="false"/>' },
    { nama: "Duotone", el: '<img class="kf-lapis" src="' + IMG + 'profil/potret-duotone.webp" alt="" width="1157" height="998" loading="lazy" decoding="async" draggable="false"/>' },
    { nama: "Raster", el: '<span class="kf-lapis kf-raster" style="-webkit-mask-image:url(' + IMG + 'profil/potret-halftone.png);mask-image:url(' + IMG + 'profil/potret-halftone.png)"></span>' },
    { nama: "Sablon", el: '<img class="kf-lapis" src="' + IMG + 'profil/potret-sablon.webp" alt="" width="1157" height="998" loading="lazy" decoding="async" draggable="false"/>' }
  ];

  function pasangFoto() {
    var fig = document.querySelector("#kontak figure");
    if (!fig || fig.dataset.tambahan === "foto") return;
    var grid = fig.parentNode;
    fig.dataset.tambahan = "foto";
    fig.classList.add("kf-me");
    grid.classList.add("kf-grid");
    var teks = "BALDYAS SATRIO ALBANI · DESAINER GRAFIS · JAKARTA · ";
    fig.innerHTML =
      '<button type="button" class="kf-panggung" data-cursor="Ganti" aria-label="Ganti gaya potret">' +
        '<svg class="kf-cincin" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="kf-jalur" d="M100 100m-86 0a86 86 0 1 1 172 0a86 86 0 1 1-172 0"/></defs>' +
          '<text><textPath href="#kf-jalur" textLength="536">' + teks + "</textPath></text></svg>" +
        '<span class="kf-cakram" aria-hidden="true"><i></i></span>' +
        '<span class="kf-orang">' + GAYA.map(function (g, i) {
          return g.el.replace('class="kf-lapis', 'data-on="' + (i === 0 ? 1 : 0) + '" class="kf-lapis');
        }).join("") + "</span>" +
        '<span class="kf-stiker" aria-hidden="true">Halo!</span>' +
      "</button>" +
      '<figcaption class="kf-ket"><span class="kf-no">1<small>/4</small></span><span class="kf-gaya">Warna</span></figcaption>';
    hidupkanFoto(fig);
  }

  function hidupkanFoto(fig) {
    var gerak = gerakNyala();
    fig.dataset.gerak = gerak ? "1" : "0";
    var panggung = fig.querySelector(".kf-panggung");
    var lapis = Array.prototype.slice.call(fig.querySelectorAll(".kf-lapis"));
    var no = fig.querySelector(".kf-no");
    var gaya = fig.querySelector(".kf-gaya");
    var i = 0, timer = 0, terlihat = false;

    function tampil(n) {
      i = (n + GAYA.length) % GAYA.length;
      lapis.forEach(function (l, k) { l.dataset.on = k === i ? "1" : "0"; });
      no.innerHTML = (i + 1) + "<small>/" + GAYA.length + "</small>";
      gaya.textContent = GAYA[i].nama;
      fig.dataset.gaya = String(i);
    }
    function jalan() {
      clearInterval(timer);
      if (!gerak || !terlihat || document.hidden) return;
      timer = setInterval(function () { tampil(i + 1); }, 2600);
    }
    panggung.addEventListener("click", function () { tampil(i + 1); jalan(); });
    panggung.addEventListener("pointermove", function (e) {
      if (!gerak || e.pointerType !== "mouse") return;
      var r = panggung.getBoundingClientRect();
      panggung.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      panggung.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    panggung.addEventListener("pointerleave", function () {
      panggung.style.setProperty("--px", "0");
      panggung.style.setProperty("--py", "0");
    });
    document.addEventListener("visibilitychange", jalan);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          terlihat = e.isIntersecting;
          if (terlihat) fig.dataset.tampil = "1";
          jalan();
        });
      }, { threshold: 0.3 }).observe(fig);
    } else { fig.dataset.tampil = "1"; terlihat = true; jalan(); }
  }

  /* ---------------- Perangkat di menu dan di daftar ruang Kontak ---------------- */
  function pasangMenu() {
    var panel = document.getElementById("menu-ruang");
    var kontakMenu = panel && panel.querySelector('nav a[href="#kontak"]');
    if (kontakMenu && !panel.querySelector('a[href="#perangkat"]')) {
      var liKontak = kontakMenu.parentNode;
      var thumbLama = kontakMenu.querySelector("span[aria-hidden]");
      var labelLama = kontakMenu.querySelector("span:not([aria-hidden])");
      var li = document.createElement("li");
      li.setAttribute("data-tambahan", "perangkat");
      li.innerHTML = '<a href="#perangkat">' +
        '<span class="' + (thumbLama ? thumbLama.className : "") + '" aria-hidden="true">' +
          '<img src="' + IMG + 'perangkat/photoshop.svg" alt="" loading="lazy" decoding="async"/></span>' +
        '<span class="' + (labelLama ? labelLama.className : "") + '">Perangkat</span></a>';
      li.firstChild.addEventListener("click", function () {
        // tutup panel menu seperti tautan bawaan
        var tombol = document.querySelector('button[aria-controls="menu-ruang"]');
        if (tombol && tombol.getAttribute("aria-expanded") === "true") tombol.click();
      });
      liKontak.parentNode.insertBefore(li, liKontak);
    }
    var kaki = document.querySelector('#kontak footer nav ul');
    if (kaki && !kaki.querySelector('a[href="#perangkat"]')) {
      var li2 = document.createElement("li");
      li2.setAttribute("data-tambahan", "perangkat");
      li2.innerHTML = '<a href="#perangkat">Perangkat</a>';
      kaki.appendChild(li2);
    }
  }

  /* ---------------- pasang setelah React siap ---------------- */
  function pasang() {
    var main = document.getElementById("isi") || document.querySelector("main");
    if (!main) return;
    var kontak = document.getElementById("kontak");
    if (!document.getElementById("perangkat")) {
      var s = buatPerangkat();
      if (kontak && kontak.parentNode === main) main.insertBefore(s, kontak);
      else main.appendChild(s);
      hidupkanPerangkat(s);
    }
    pasangMenu();
    pasangFoto();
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
      if ((sudahHydrate(main) && sudahHydrate(akhir)) || coba > 120) setTimeout(cb, 300);
      else setTimeout(cek, 100);
    })();
  }

  function jaga() {
    var main = document.getElementById("isi") || document.querySelector("main");
    if (!main || !("MutationObserver" in window)) return;
    var ulang = 0;
    var ob = new MutationObserver(function () {
      if (ulang > 5) return;
      var fig = document.querySelector("#kontak figure");
      var menuHilang = document.querySelector('#menu-ruang a[href="#kontak"]') && !document.querySelector('#menu-ruang a[href="#perangkat"]');
      if (!document.getElementById("perangkat") || (fig && fig.dataset.tambahan !== "foto") || menuHilang) {
        ulang++;
        setTimeout(pasang, 50);
      }
    });
    ob.observe(main, { childList: true, subtree: true });
    var panel = document.getElementById("menu-ruang");
    if (panel) ob.observe(panel, { childList: true, subtree: true });
  }

  function mulai() { tungguReact(function () { pasang(); jaga(); }); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai);
  else mulai();
})();
