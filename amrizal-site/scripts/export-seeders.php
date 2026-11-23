<?php
/**
 * One-off migration helper: extracts the literal data arrays from the old
 * Laravel seeders into JSON files under src/data/. No Laravel/DB required.
 *
 * Usage (from amrizal-site/):  php scripts/export-seeders.php ../database/seeders
 *
 * After the migration, edit the JSON files in src/data/ directly.
 */
$dir = rtrim($argv[1] ?? '../database/seeders', '/');
$out = __DIR__ . '/../src/data';
@mkdir($out, 0777, true);

/** Evaluate the first PHP array literal that follows $marker in $file. */
function extractArray(string $file, string $marker): array {
    $src = file_get_contents($file);
    $pos = strpos($src, $marker);
    if ($pos === false) throw new RuntimeException("'$marker' not found in $file");
    $tokens = token_get_all('<?php ' . substr($src, $pos + strlen($marker) - 1));
    $depth = 0; $code = ''; $started = false;
    foreach (array_slice($tokens, 1) as $t) {
        $s = is_array($t) ? $t[1] : $t;
        if ($t === '[') { $depth++; $started = true; }
        if ($t === ']') $depth--;
        if ($started) $code .= $s;
        if ($started && $depth === 0) break;
    }
    return eval("return $code;");
}

function slug(string $s): string {
    $s = iconv('UTF-8', 'ASCII//TRANSLIT', $s);
    return trim(strtolower(preg_replace('/[^A-Za-z0-9]+/', '-', $s)), '-');
}
function img(?string $p): ?string { return $p ? '/images/' . $p : null; }
function save(string $out, string $name, $data): void {
    file_put_contents("$out/$name.json", json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n");
    echo "wrote $name.json\n";
}

// ── Profile ───────────────────────────────────────────────────────────
$p = extractArray("$dir/ProfileSeeder.php", 'Profile::create([');
save($out, 'profile', [
    'name' => 'Muhamad Amrizal Nahar',
    'summary_id' => $p['summary_id'],
    'summary_en' => $p['summary_en'],
    'photo' => img($p['photo']),
    'cv_id' => img($p['cv_id']),
    'cv_en' => img($p['cv_en']),
]);

// ── Experiences ───────────────────────────────────────────────────────
$rows = extractArray("$dir/ExperienceSeeder.php", '$experiences = [');
usort($rows, fn ($a, $b) => $a['sort_order'] <=> $b['sort_order']);
save($out, 'experiences', array_map(fn ($r) => [
    'company_name' => $r['company_name'],
    'logo' => img($r['logo']),
    'position' => $r['position'],
    'description_id' => $r['description_id'],
    'description_en' => $r['description_en'],
    'started_at' => $r['started_at'],
    'ended_at' => $r['ended_at'],
    'is_current' => (bool) $r['is_current'],
], $rows));

// ── Educations ────────────────────────────────────────────────────────
$rows = extractArray("$dir/EducationSeeder.php", '$educations = [');
usort($rows, fn ($a, $b) => $a['sort_order'] <=> $b['sort_order']);
save($out, 'educations', array_map(fn ($r) => [
    'institution_name' => $r['institution_name'],
    'logo' => img($r['logo']),
    'degree' => $r['degree'],
    'major_id' => $r['major_id'],
    'major_en' => $r['major_en'],
    'started_at' => $r['started_at'],
    'ended_at' => $r['ended_at'],
], $rows));

// ── Skills ────────────────────────────────────────────────────────────
$rows = extractArray("$dir/SkillSeeder.php", '$categories = [');
usort($rows, fn ($a, $b) => $a['sort_order'] <=> $b['sort_order']);
save($out, 'skills', array_map(fn ($r) => [
    'name_id' => $r['name_id'],
    'name_en' => $r['name_en'],
    'skills' => $r['skills'],
], $rows));

// ── Certificates ──────────────────────────────────────────────────────
$rows = extractArray("$dir/CertificateSeeder.php", '$certificates = [');
$rows = array_filter($rows, fn ($r) => $r['status'] === 'publish');
usort($rows, fn ($a, $b) => $a['sort_order'] <=> $b['sort_order']);
save($out, 'certificates', array_values(array_map(fn ($r) => [
    'title_id' => $r['title_id'],
    'title_en' => $r['title_en'],
    'issuer_name' => $r['issuer_name'],
    'issuer_logo' => img($r['issuer_logo']),
    'certificate_image' => img($r['certificate_image']),
    'issued_at' => $r['issued_at'],
    'expired_at' => $r['expired_at'],
    'verify_url' => $r['verify_url'],
    'description_id' => $r['description_id'],
    'description_en' => $r['description_en'],
], $rows)));

// ── Categories & tags ─────────────────────────────────────────────────
$cats = extractArray("$dir/MasterDataSeeder.php", '$categories = [');
$tags = extractArray("$dir/MasterDataSeeder.php", '$tags = [');
save($out, 'categories', array_map(fn ($c) => [
    'slug' => $c['slug'], 'name_id' => $c['name_id'], 'name_en' => $c['name_en'],
], array_values(array_filter($cats, fn ($c) => $c['module_type'] === 'post'))));
$tagIndex = [];
foreach ($tags as $t) $tagIndex[$t['name_id']] = ['slug' => slug($t['name_id']), 'name_id' => $t['name_id'], 'name_en' => $t['name_en']];
$catIndex = [];
foreach ($cats as $c) $catIndex[$c['name']] = $c['slug'];

// ── Posts ─────────────────────────────────────────────────────────────
$rows = extractArray("$dir/ContentSeeder.php", '$posts = [');
usort($rows, fn ($a, $b) => strcmp($b['published_at'], $a['published_at'])); // newest first
save($out, 'posts', array_map(fn ($r) => [
    'slug' => slug($r['title_id']),
    'title_id' => $r['title_id'],
    'title_en' => $r['title_en'] ?? null,
    'category' => $catIndex[$r['category']] ?? null,
    'tags' => array_values(array_filter(array_map(fn ($t) => $tagIndex[$t]['slug'] ?? null, $r['tags']))),
    'thumbnail' => img($r['thumbnail'] ?? null),
    'author' => 'Amrizal Nahar',
    'published_at' => $r['published_at'],
    'content_id' => $r['content_id'],
    'content_en' => $r['content_en'] ?? null,
], $rows));
save($out, 'tags', array_values($tagIndex));

// ── Projects ──────────────────────────────────────────────────────────
$rows = extractArray("$dir/ProjectSeeder.php", '$projects = [');
$rows = array_filter($rows, fn ($r) => $r['status'] === 'publish');
usort($rows, fn ($a, $b) => $a['sort_order'] <=> $b['sort_order']);
save($out, 'projects', array_values(array_map(fn ($r) => [
    'slug' => slug($r['title_id']),
    'title_id' => $r['title_id'],
    'title_en' => $r['title_en'] ?? null,
    'type' => $r['type'],
    'company_name' => $r['company_name'],
    'role' => $r['role'],
    'period' => $r['period'],
    'thumbnail' => img($r['thumbnail']),
    'gallery' => array_map('img', $r['gallery'] ?? []),
    'demo_url' => $r['demo_url'],
    'repo_url' => $r['repo_url'],
    'technologies' => $r['technologies'],
    'members' => $r['members'],
    'short_description_id' => $r['short_description_id'],
    'short_description_en' => $r['short_description_en'] ?? null,
    'full_description_id' => $r['full_description_id'],
    'full_description_en' => $r['full_description_en'] ?? null,
], $rows)));
