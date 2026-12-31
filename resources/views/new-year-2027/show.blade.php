<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#06141f">
<title>{{ $judul }}</title>
<meta name="description" content="{{ $deskripsi }}">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="{{ $judul }}">
<meta property="og:description" content="{{ $deskripsi }}">
<meta property="og:url" content="{{ $url }}">
<meta property="og:image" content="{{ $gambar }}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bellota+Text:ital,wght@0,400;0,700;1,400&family=Parisienne&family=Sansita+Swashed:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{{ asset('new-year-2027/gaya.css') }}?v={{ filemtime(public_path('new-year-2027/gaya.css')) }}">
</head>
<body>
<div id="langit"></div>
<canvas id="kanvas" aria-hidden="true"></canvas>

<!-- atap kampung -->
<svg id="atap" viewBox="0 0 1600 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g fill="#0a2431">
    <path d="M0 210V130l70-42 90 42h50l60-60h70l55 60h65l80-46 84 46h70l50-52h90l54 52h60l74-44 86 44h60l62-62h64l58 62h66l80-40 82 40v80z"/>
    <path d="M1290 210c4-62 0-104-12-140l6-2c14 38 18 82 16 142zM1280 70c-26-22-52-20-70-2 26-8 46-6 70 2zM1280 70c-14-32-38-42-62-36 26 6 42 16 62 36zM1280 70c0-32 18-50 44-54-20 14-32 30-44 54zM1280 70c22-20 50-18 68 4-24-10-44-12-68-4zM1280 70c-18-4-40 10-46 34 14-18 26-28 46-34zM1280 70c20 2 38 16 40 38-12-18-22-30-40-38z"/>
  </g>
  <g fill="#040f18">
    <path d="M0 210v-48l96-50 104 50h40v-20l74-40h66l78 40v20h62l50-34 58 34h62v-26h220v26h52l84-54 92 54h46l66-46h74l70 46h40l84-44 82 44v48z"/>
    <path d="M330 104V48h-22v-3h22V34h-14v-3h34v3h-16v11h26v3h-26v56zM1220 116V66h-20v-3h50v3h-26v50zM508 148v-34h44v34zM504 112h52l-8-9h-36z"/>
  </g>
  <g>
    <path class="jendela" d="M84 172h18v16H84zM106 172h18v16h-18z"/>
    <path class="jendela kedip" d="M334 158h16v18h-16zM354 158h16v18h-16zM1230 172h18v16h-18z"/>
    <path class="jendela" d="M1000 158h16v18h-16zM1450 176h18v15h-18z"/>
    <path class="jendela kedip" style="animation-delay:-5s" d="M592 178h14v14h-14z"/>
  </g>
</svg>

<button id="suara" type="button" aria-pressed="false" hidden><i aria-hidden="true"><b></b><b></b><b></b></i><span>Musik nyala</span></button>

<main>
<!-- 1 -->
<section class="adegan aktif" id="sumbu">
  <div class="kepala">
    <div id="menuju" role="timer" aria-live="off"><p id="menujuKet">Menuju 2027</p><div id="angka"></div></div>
    <h1>Ada satu kembang api, dan namamu tertulis di situ.</h1>
  </div>
  <button id="roket" type="button">
    <svg viewBox="0 0 200 470" aria-hidden="true">
      <g id="tali" fill="none" stroke-linecap="round">
        <path id="taliPath" pathLength="1" d="M178 452C150 470 128 440 140 412S150 352 122 344 104 334 104 326" stroke="#e8d2a4" stroke-width="5" stroke-dasharray="1" stroke-dashoffset="0"/>
      </g>
      <g id="badan">
        <rect x="95" y="300" width="9" height="168" fill="#9b7443"/>
        <path d="M100 0 158 92H42z" fill="#d93a1c"/><path d="M100 0 158 92h-34z" fill="#a82610"/>
        <rect x="52" y="92" width="96" height="236" fill="#f4e4c1"/>
        <path d="M52 92h96v16H52zM52 312h96v16H52z" fill="#1b7f7c"/>
        <path d="M52 112h96v5H52zM52 303h96v5H52z" fill="#d93a1c"/>
        <text x="100" y="142" text-anchor="middle" font-family="Sansita Swashed,Georgia" font-weight="700" font-size="24" fill="#1b7f7c">2027</text>
        <text id="namaRoket" transform="translate(100 227) rotate(-90)" text-anchor="middle" dominant-baseline="central" font-family="Sansita Swashed,Georgia" font-weight="700" fill="#d93a1c"></text>
        <path d="M130 92h18v236h-18z" fill="#1b2a33" opacity=".16"/>
        <path d="M62 328h76l-8 14H70z" fill="#1b2a33"/>
      </g>
    </svg>
    <span id="ajakan">Nyalakan sumbunya</span>
  </button>
</section>

<!-- 2 -->
<section class="adegan" id="tunjuk" inert>
  <p id="narasi" aria-live="polite"></p>
  <button class="tautan" id="lewati" type="button">Langsung ke kartunya</button>
</section>

<!-- 3 -->
<section class="adegan" id="kartu" inert>
  <div>
    <div id="lipat">
      <button class="sisi" id="muka" type="button" aria-label="Buka kartu ucapan">
        <span id="label">
          <span class="salam">Selamat Tahun Baru</span>
          <span class="tahun">2027</span>
          <span class="buat"><em>untuk</em><strong data-nama></strong></span>
        </span>
      </button>
      <article class="sisi" id="isi" tabindex="-1" inert></article>
    </div>
    <div class="kaki">
      <p class="petunjuk">Ketuk kartunya untuk membuka</p>
      <button class="tombol" id="giliran" type="button" hidden>Sekarang giliranmu</button>
    </div>
  </div>
</section>

<!-- 4 -->
<section class="adegan" id="tulis" inert>
  <form novalidate>
    <h2><label for="harapan">Apa harapanmu untuk 2027?</label></h2>
    <textarea id="harapan" maxlength="180" placeholder="Di 2027, aku ingin…" aria-describedby="ket galat"></textarea>
    <div class="baris"><span id="ket"></span><span id="hitung">0/180</span></div>
    <p id="galat" role="alert" hidden></p>
    <button class="tombol" type="submit">Terbangkan harapanku</button>
  </form>
</section>

<!-- 5 -->
<section class="adegan" id="akhir" inert>
  <p id="terbang"></p>
  <div id="penutup">
    <p id="mundur" hidden></p>
    <p id="pesanAkhir"></p>
    <div><button class="tautan" id="bacaLagi" type="button">Baca kartunya lagi</button><button class="tautan" id="ulang" type="button">Ulangi dari awal</button></div>
  </div>
</section>
</main>

<script>window.TAHUN_BARU = @json($data);</script>
<script src="{{ asset('new-year-2027/cerita.js') }}?v={{ filemtime(public_path('new-year-2027/cerita.js')) }}"></script>
</body>
</html>
