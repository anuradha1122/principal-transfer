<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('schools', function (Blueprint $table): void {
            $table->id();

            $table
                ->foreignId('division_id')
                ->constrained()
                ->restrictOnDelete();

            $table
                ->string('census_number', 30)
                ->unique();

            $table->string('name', 255);

            $table
                ->enum('school_type', [
                    '1AB',
                    '1C',
                    'Type 2',
                    'Type 3',
                    'Other',
                ])
                ->nullable();

            $table
                ->enum('gender_type', [
                    'Mixed',
                    'Boys',
                    'Girls',
                ])
                ->default('Mixed');

            $table
                ->enum('school_level', [
                    'Grade 1-5',
                    'Grade 1-8',
                    'Grade 1-11',
                    'Grade 1-13',
                    'Grade 6-11',
                    'Grade 6-13',
                    'Other'
                ])
                ->nullable();

            $table
                ->json('mediums')
                ->nullable();

            $table
                ->string('address_line_1')
                ->nullable();

            $table
                ->string('address_line_2')
                ->nullable();

            $table
                ->string('city', 100)
                ->nullable();

            $table
                ->string('postal_code', 20)
                ->nullable();

            $table
                ->string('telephone', 30)
                ->nullable();

            $table
                ->string('email')
                ->nullable();

            $table
                ->unsignedInteger('student_count')
                ->nullable();

            $table
                ->unsignedInteger('teacher_count')
                ->nullable();

            $table
                ->boolean('is_national_school')
                ->default(false);

            $table
                ->boolean('is_active')
                ->default(true);

            $table->timestamps();

            $table->index(
                [
                    'division_id',
                    'is_active',
                ],
                'schools_division_active_idx'
            );

            $table->index(
                [
                    'school_type',
                    'gender_type',
                ],
                'schools_type_gender_idx'
            );

            $table->index(
                'name',
                'schools_name_idx'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schools');
    }
};
