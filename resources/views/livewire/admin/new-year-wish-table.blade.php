<div>
    <h1 class="text-xl font-bold text-neutral-800 mb-6">Harapan 2027</h1>

    <!-- Pembuat link -->
    <div x-data="{
            nama: '', tersalin: false, dasar: @js(route('new-year.show')),
            get link() {
                const slug = this.nama.trim().toLowerCase().replace(/[^\p{L}\p{N}'.]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 40);
                return slug ? this.dasar + '/' + encodeURIComponent(slug) : '';
            },
         }"
         class="bg-white rounded-xl shadow-sm border border-neutral-200 p-4 mb-4">
        <label for="nama-penerima" class="block text-sm font-medium text-neutral-700 mb-2">Buat link untuk</label>
        <input id="nama-penerima" x-model="nama" @input="tersalin = false" type="text" placeholder="Nama penerima" maxlength="40"
               class="w-full border-neutral-300 focus:border-primary-600 focus:ring-primary-600 rounded-lg text-sm">
        <div x-show="link" x-cloak class="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <a :href="link" target="_blank" x-text="link" class="text-sm text-primary-600 break-all flex-1"></a>
            <button type="button" @click="navigator.clipboard.writeText(link).then(() => tersalin = true)"
                    class="px-4 py-2 bg-primary-600 text-white text-xs font-medium rounded-lg hover:bg-primary-700 transition-colors"
                    x-text="tersalin ? 'Link tersalin' : 'Salin link'"></button>
        </div>
    </div>

    <!-- Daftar harapan -->
    <div class="bg-white rounded-xl shadow-sm border border-neutral-200 divide-y divide-neutral-100">
        @forelse ($this->wishes as $wish)
            <div class="px-5 py-4" wire:key="wish-{{ $wish->id }}">
                <div class="flex flex-wrap justify-between gap-x-4 text-sm">
                    <span class="font-medium text-neutral-800">{{ $wish->name }}</span>
                    <span class="text-neutral-500">{{ $wish->created_at->translatedFormat('d M Y H:i') }}</span>
                </div>
                <p class="mt-1 text-neutral-700 break-words">{{ $wish->wish }}</p>
            </div>
        @empty
            <p class="px-5 py-8 text-center text-sm text-neutral-500">Belum ada harapan yang masuk.</p>
        @endforelse
    </div>

    <div class="mt-4">{{ $this->wishes->links() }}</div>
</div>
