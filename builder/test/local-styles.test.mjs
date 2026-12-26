import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildLocalStyles } from '../local-styles.mjs';

const roles = {
    background: '#0d0705', surface: '#0d0705', on_surface: '#f8ead6',
    surface_container: '#1a0e0a', surface_container_high: '#28140d', surface_container_highest: '#3a1c10',
    surface_container_lowest: '#0a0504', on_surface_variant: '#d9c3a6',
    outline: '#9c7a58', outline_variant: '#5c4330',
    primary: '#f3890c', error: '#ff6b5e',
};

test('Glance ships as a built-in self-hosted style with literal palette colours', () => {
    const [glance] = buildLocalStyles({ roles }, 'dark');
    assert.equal(glance.id, 'glance');
    assert.equal(glance.name, 'Glance');
    assert.equal(glance.blocks.length, 1);
    assert.deepEqual(glance.blocks[0].matchers, [{ t: 'domain', v: 'glance.example.com' }]);
    const { css } = glance.blocks[0];
    assert.match(css, /--color-primary: #f3890c !important;/);
    assert.match(css, /--color-background: #0d0705 !important;/);
    assert.match(css, /--color-negative: #ff6b5e !important;/);
    assert.doesNotMatch(css, /--shelltint-/);
});

test('Glance falls back when an optional role is missing', () => {
    const [glance] = buildLocalStyles({ roles: { primary: '#ffffff', surface: '#000000', on_surface: '#eeeeee' } }, 'light');
    const { css } = glance.blocks[0];
    assert.match(css, /--color-background: #000000 !important;/);
    assert.match(css, /--color-text-base: #eeeeee !important;/);
});
