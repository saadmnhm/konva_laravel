<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Student>
 */
class StudentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $classes = ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B'];
        
        return [
            'name' => fake()->name(),
            'class' => fake()->randomElement($classes),
            'average' => fake()->randomFloat(2, 8, 20),
            'year' => date('Y'),
        ];
    }
}
