<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tools', function (Blueprint $table) {
            $table->id();

            // Matches ToolDefinition::key(). Engine, accepted formats and
            // limits are read from the definition, not stored here.
            $table->string('key', 100)->unique();

            $table->foreignId('category_id')->constrained()->restrictOnDelete();
            $table->string('name', 120);
            $table->string('slug', 140)->unique();
            $table->string('summary');
            $table->text('description');
            $table->string('icon', 60);
            $table->json('keywords');
            $table->json('aliases');
            $table->json('instructions');
            $table->json('faqs');
            $table->string('tier', 20)->default('free');
            $table->string('seo_title')->nullable();
            $table->string('seo_description', 320)->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->timestamp('released_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['category_id', 'is_active', 'sort_order']);
            $table->index(['is_active', 'released_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tools');
    }
};
