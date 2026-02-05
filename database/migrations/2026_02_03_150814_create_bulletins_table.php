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
        Schema::create('bulletins', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->integer('width')->default(800);
            $table->integer('height')->default(600);
            $table->string('background_color')->default('#ffffff');
            $table->string('background_image')->nullable();
            $table->json('canvas_data')->nullable(); // Store complete Konva JSON
            $table->string('thumbnail')->nullable();
            $table->boolean('is_template')->default(false); // Distinguish templates from instances
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bulletins');
    }
};
