<?php

return [

    'pengirim' => 'Amrizal',

    // Lagu latar sendiri, mis. '/new-year-2027/lagu.mp3' (taruh filenya di public/new-year-2027).
    // Kosong = kotak musik "Auld Lang Syne" bawaan.
    'musik' => '',

    // Isi surat untuk semua orang. {nama} otomatis diganti nama penerima.
    'surat' => [
        'Satu tahun lagi selesai, dan aku senang kamu ada di dalamnya.',
        'Terima kasih untuk obrolan yang kelewat panjang, untuk kabar-kabar kecil yang kamu bagi, dan untuk tetap ada di hari yang tidak mudah. Mungkin kamu tidak sadar seberapa besar artinya buatku.',
        'Semoga 2027 ramah kepadamu. Semoga yang berat jadi lebih ringan, yang kamu tunggu akhirnya datang, dan kamu punya banyak alasan untuk tertawa sampai lupa waktu.',
        'Kalau nanti ada malam yang terasa gelap, ingat ya, {nama}: pernah ada langit yang menyala khusus untukmu.',
    ],

    // Surat khusus. Kuncinya sama dengan nama di URL, mis. /new-year-2027/ibu.
    // 'nama' boleh dikosongkan kalau cukup memakai nama dari URL.
    'khusus' => [
        'kakaku-tercinta' => [
            'nama' => 'Kakaku Tercinta',
            'surat' => [
                'Selamat tahun baru, Kak.',
                'Aku jarang bilang ini langsung, jadi malam ini aku titipkan lewat kembang api: terima kasih sudah jadi kakakku.',
                'Terima kasih untuk hal-hal yang Kakak lakukan diam-diam, untuk nasihat yang kadang baru aku mengerti belakangan, dan untuk tetap sayang sama aku, termasuk waktu aku lagi menyebalkan.',
                'Semoga di 2027 Kakak sehat, hatinya tenang, dan yang selama ini Kakak doakan satu per satu terwujud. Semoga Kakak juga ingat istirahat dan memikirkan diri sendiri, bukan cuma orang lain.',
                'Kalau nanti ada hari yang berat, cerita ke aku ya, Kak. Aku memang adik, tapi aku juga mau jadi tempat Kakak bersandar.',
            ],
        ],
        // 'ibu' => [
        //     'nama' => 'Ibu',
        //     'surat' => [
        //         'Paragraf pertama.',
        //         'Paragraf kedua.',
        //     ],
        // ],
    ],

];
