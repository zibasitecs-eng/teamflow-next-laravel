<?php

namespace Tests\Feature;

use Tests\TestCase;

class DashboardApiTest extends TestCase
{
    public function test_dashboard_payload_is_available(): void
    {
        $this->getJson('/api/dashboard')->assertOk()->assertJsonPath('sprint.progress', 68);
    }

    public function test_task_creation_is_validated(): void
    {
        $this->postJson('/api/tasks', ['title' => 'Prepare release', 'status' => 'todo'])
            ->assertCreated()->assertJsonPath('title', 'Prepare release');
    }
}
