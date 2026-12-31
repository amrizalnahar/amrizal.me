<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\NewYearWish;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Str;
use Illuminate\View\View;

class NewYearController extends Controller
{
    public function show(?string $nama = null): View
    {
        $penerima = $this->penerima($nama);
        $slug = $penerima['slug'];

        return view('new-year-2027.show', [
            'judul' => $slug ? "Ada kembang api untuk {$penerima['nama']}" : 'Ada kembang api untukmu',
            'deskripsi' => 'Buka, lalu nyalakan sumbunya. Dari '.config('new-year.pengirim').'.',
            'url' => $slug ? route('new-year.show', $slug) : route('new-year.show'),
            'gambar' => route('new-year.image', $slug ?: 'kamu'),
            'data' => [
                'slug' => $slug,
                'nama' => $penerima['nama'],
                'pengirim' => config('new-year.pengirim'),
                'surat' => $penerima['surat'],
                'musik' => config('new-year.musik'),
                'endpoint' => route('new-year.wish', $slug ?: 'kamu', false),
            ],
        ]);
    }

    public function wish(Request $request, string $nama): JsonResponse
    {
        $data = $request->validate(['harapan' => ['required', 'string', 'max:180']]);
        $penerima = $this->penerima($nama);

        NewYearWish::create([
            'slug' => $penerima['slug'],
            'name' => $penerima['nama'],
            'wish' => $data['harapan'],
        ]);

        return response()->json(['ok' => true], 201);
    }

    /**
     * Gambar preview link (WhatsApp dll.): latar siap pakai + nama penerima.
     */
    public function image(string $nama): Response
    {
        $latar = resource_path('images/new-year-2027.jpg');
        $isi = function_exists('imagettftext')
            ? $this->gambarDenganNama($latar, $this->penerima($nama)['nama'])
            : file_get_contents($latar);

        return response($isi, 200, [
            'Content-Type' => 'image/jpeg',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }

    private function gambarDenganNama(string $latar, string $nama): string
    {
        $img = imagecreatefromjpeg($latar);
        $font = resource_path('fonts/SansitaSwashed-Bold.ttf');

        $this->tulisTengah($img, $font, 'Ada kembang api untuk', 40, 205, [244, 228, 193]);
        $this->tulisTengah($img, $font, $nama, 118, 345, [255, 192, 74]);

        ob_start();
        imagejpeg($img, null, 84);

        return ob_get_clean();
    }

    private function tulisTengah(\GdImage $img, string $font, string $teks, float $ukuran, int $garisDasar, array $rgb): void
    {
        $lebar = fn (float $u) => ($k = imagettfbbox($u, 0, $font, $teks))[2] - $k[0];
        $maks = 1000;

        if ($lebar($ukuran) > $maks) {
            $ukuran *= $maks / $lebar($ukuran);
        }

        $x = (int) ((imagesx($img) - $lebar($ukuran)) / 2);
        imagettftext($img, $ukuran, 0, $x + 3, $garisDasar + 4, imagecolorallocate($img, 6, 20, 31), $font, $teks);
        imagettftext($img, $ukuran, 0, $x, $garisDasar, imagecolorallocate($img, ...$rgb), $font, $teks);
    }

    /**
     * @return array{slug: string, nama: string, surat: list<string>}
     */
    private function penerima(?string $nama): array
    {
        $slug = Str::limit(trim(preg_replace('/[^\pL\pN\'.]+/u', '-', Str::lower((string) $nama)), '-'), 40, '');
        $khusus = config('new-year.khusus')[$slug] ?? [];
        $tampil = ($khusus['nama'] ?? null)
            ?: (implode(' ', array_map(Str::ucfirst(...), array_filter(explode('-', $slug)))) ?: 'Kamu');

        return [
            'slug' => $slug,
            'nama' => $tampil,
            'surat' => array_map(
                fn (string $p) => str_replace('{nama}', $tampil, $p),
                $khusus['surat'] ?? config('new-year.surat'),
            ),
        ];
    }
}
