<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('new_year_wishes', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->index();
            $table->string('name');
            $table->string('wish', 500);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('new_year_wishes');
    }
};
