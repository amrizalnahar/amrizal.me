<?php

namespace App\Livewire\Admin;

use App\Models\NewYearWish;
use Livewire\Attributes\Computed;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('layouts.admin')]
class NewYearWishTable extends Component
{
    use WithPagination;

    #[Computed]
    public function wishes()
    {
        return NewYearWish::query()->latest()->paginate(25);
    }

    public function render()
    {
        return view('livewire.admin.new-year-wish-table');
    }
}
