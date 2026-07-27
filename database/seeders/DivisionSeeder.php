<?php

namespace Database\Seeders;

use App\Models\Division;
use App\Models\Zone;
use Illuminate\Database\Seeder;
use RuntimeException;

class DivisionSeeder extends Seeder
{
    public function run(): void
    {
        $ratnapuraZone = Zone::query()
            ->where('code', 'RAT')
            ->first();

        if (! $ratnapuraZone) {
            throw new RuntimeException(
                'Ratnapura Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $ratnapuraZone->id,
                'name' => 'Ratnapura',
                'code' => 'RAT-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $ratnapuraZone->id,
                'name' => 'Kuruwita',
                'code' => 'RAT-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $ratnapuraZone->id,
                'name' => 'Eheliyagoda',
                'code' => 'RAT-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'zone_id' => $ratnapuraZone->id,
                'name' => 'Pelmadulla',
                'code' => 'RAT-DIV-04',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'zone_id' => $ratnapuraZone->id,
                'name' => 'Sri Pada',
                'code' => 'RAT-DIV-05',
                'sort_order' => 5,
                'is_active' => true,
            ],

        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $balangodaZone = Zone::query()
            ->where('code', 'BAL')
            ->first();

        if (! $balangodaZone) {
            throw new RuntimeException(
                'Balangoda Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $balangodaZone->id,
                'name' => 'Balangoda',
                'code' => 'BAL-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $balangodaZone->id,
                'name' => 'Imbulpe',
                'code' => 'BAL-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $balangodaZone->id,
                'name' => 'Weligepola',
                'code' => 'BAL-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $embilipitiyaZone = Zone::query()
            ->where('code', 'EMB')
            ->first();

        if (! $embilipitiyaZone) {
            throw new RuntimeException(
                'Embilipitiya Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $embilipitiyaZone->id,
                'name' => 'Embilipitiya',
                'code' => 'EMB-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $embilipitiyaZone->id,
                'name' => 'Godakawela',
                'code' => 'EMB-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $embilipitiyaZone->id,
                'name' => 'Kolonne',
                'code' => 'EMB-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $nivithigalaZone = Zone::query()
            ->where('code', 'NIV')
            ->first();

        if (! $nivithigalaZone) {
            throw new RuntimeException(
                'Nivithigala Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $nivithigalaZone->id,
                'name' => 'Nivithigala',
                'code' => 'NIV-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $nivithigalaZone->id,
                'name' => 'Kahawatta',
                'code' => 'NIV-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $nivithigalaZone->id,
                'name' => 'Elapatha',
                'code' => 'NIV-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'zone_id' => $nivithigalaZone->id,
                'name' => 'Kalawana',
                'code' => 'NIV-DIV-04',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'zone_id' => $nivithigalaZone->id,
                'name' => 'Ayagama',
                'code' => 'NIV-DIV-05',
                'sort_order' => 5,
                'is_active' => true,
            ],


        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $kegalleZone = Zone::query()
            ->where('code', 'KEG')
            ->first();

        if (! $kegalleZone) {
            throw new RuntimeException(
                'Kegalle Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $kegalleZone->id,
                'name' => 'Kegalle',
                'code' => 'KEG-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $kegalleZone->id,
                'name' => 'Galigamuwa',
                'code' => 'KEG-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $kegalleZone->id,
                'name' => 'Dedigama',
                'code' => 'KEG-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'zone_id' => $kegalleZone->id,
                'name' => 'Warakapola',
                'code' => 'KEG-DIV-04',
                'sort_order' => 4,
                'is_active' => true,
            ],

        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $mawanellaZone = Zone::query()
            ->where('code', 'MAW')
            ->first();

        if (! $mawanellaZone) {
            throw new RuntimeException(
                'Mawanella Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $mawanellaZone->id,
                'name' => 'Mawanella',
                'code' => 'MAW-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $mawanellaZone->id,
                'name' => 'Rambukkana',
                'code' => 'MAW-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $mawanellaZone->id,
                'name' => 'Aranayaka',
                'code' => 'MAW-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],

        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }

        $dehiowitaZone = Zone::query()
            ->where('code', 'DEH')
            ->first();

        if (! $dehiowitaZone) {
            throw new RuntimeException(
                'Dehiowita Zone was not found. Run ZoneSeeder first.'
            );
        }

        $divisions = [
            [
                'zone_id' => $dehiowitaZone->id,
                'name' => 'Dehiowita',
                'code' => 'DEH-DIV-01',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'zone_id' => $dehiowitaZone->id,
                'name' => 'Ruwanwella',
                'code' => 'DEH-DIV-02',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'zone_id' => $dehiowitaZone->id,
                'name' => 'Deraniyagala',
                'code' => 'DEH-DIV-03',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'zone_id' => $dehiowitaZone->id,
                'name' => 'Yatiyanthota',
                'code' => 'DEH-DIV-04',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'zone_id' => $dehiowitaZone->id,
                'name' => 'Kithulgala',
                'code' => 'DEH-DIV-05',
                'sort_order' => 5,
                'is_active' => true,
            ],

        ];

        foreach ($divisions as $division) {
            Division::query()->updateOrCreate(
                [
                    'code' => $division['code'],
                ],
                $division
            );
        }
    }
}
