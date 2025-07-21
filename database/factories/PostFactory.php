<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Post>
 */
class PostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'device_id' => fake()->unique()->isbn13(),
            'details' => json_encode([
                'address' => fake()->address(),
                'city' => fake()->city(),
                'country' => fake()->country()
            ])
        ];
    }
}
