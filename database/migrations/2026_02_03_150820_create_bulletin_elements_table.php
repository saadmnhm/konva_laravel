<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bulletin_elements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bulletin_id')->constrained()->onDelete('cascade');
            $table->string('type'); // text, image, shape, line, etc.
            $table->json('properties'); // x, y, width, height, rotation, etc.
            $table->text('content')->nullable(); // For text elements
            $table->string('src')->nullable(); // For image elements
            $table->integer('z_index')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bulletin_elements');
    }
};
