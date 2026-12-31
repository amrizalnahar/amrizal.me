<?php

namespace Tests\Feature;

use App\Models\NewYearWish;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class NewYearTest extends TestCase
{
    use RefreshDatabase;

    public function test_page_is_personalised_with_link_preview(): void
    {
        $this->get('/new-year-2027/dinda-permata')
            ->assertOk()
            ->assertSee('<meta property="og:title" content="Ada kembang api untuk Dinda Permata">', false)
            ->assertSee('/new-year-2027/dinda-permata/preview.jpg', false);
    }

    public function test_page_works_without_name_and_escapes_markup(): void
    {
        $this->get('/new-year-2027')->assertOk()->assertSee('Ada kembang api untukmu');
        $this->get('/new-year-2027/'.rawurlencode('<img src=x onerror=alert(1)>'))
            ->assertOk()
            ->assertDontSee('<img', false);
    }

    public function test_custom_letter_is_only_sent_to_its_recipient(): void
    {
        config(['new-year.khusus' => ['ibu' => ['nama' => 'Ibu Tersayang', 'surat' => ['Rahasia untuk {nama}']]]]);

        $this->get('/new-year-2027/ibu')->assertSee('Rahasia untuk Ibu Tersayang');
        $this->get('/new-year-2027/dinda')->assertDontSee('Rahasia');
    }

    public function test_preview_image_is_a_small_jpeg(): void
    {
        $response = $this->get('/new-year-2027/bu-ratna-kusumawardhani/preview.jpg')->assertOk();

        $this->assertSame([1200, 630, IMAGETYPE_JPEG], array_slice(getimagesizefromstring($response->getContent()), 0, 3));
        $this->assertLessThan(300 * 1024, strlen($response->getContent()));
    }

    public function test_wish_is_stored(): void
    {
        $this->postJson('/new-year-2027/dinda-permata/harapan', ['harapan' => 'Lebih sering pulang'])->assertCreated();
        $this->postJson('/new-year-2027/dinda-permata/harapan', ['harapan' => ''])->assertUnprocessable();
        $this->postJson('/new-year-2027/dinda-permata/harapan', ['harapan' => str_repeat('a', 181)])->assertUnprocessable();

        $this->assertSame(1, NewYearWish::count());
        $this->assertDatabaseHas('new_year_wishes', ['name' => 'Dinda Permata', 'wish' => 'Lebih sering pulang']);
    }

    public function test_only_super_admin_can_read_wishes(): void
    {
        NewYearWish::create(['slug' => 'dinda', 'name' => 'Dinda', 'wish' => 'Lebih sering pulang']);
        Role::create(['name' => 'super-admin']);

        $this->get('/admin/new-year-2027')->assertRedirect('/admin/login');
        $this->actingAs(User::factory()->create())->get('/admin/new-year-2027')->assertForbidden();
        $this->actingAs(User::factory()->create()->assignRole('super-admin'))
            ->get('/admin/new-year-2027')->assertOk()->assertSee('Lebih sering pulang');
    }
}
