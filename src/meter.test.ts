import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { meter } from './meter'

// joshuafolkken/kit#8917: STEINS;GATE's divergence meter — the world line each event reaches, the
// point that never spins, and the field named beside the panel.

const { HOST, fresh_grid, row_text, state_at } = run_board_theme_addon_testing
const { divergence_meter, nixie_char, nixie_glow, world_of } = meter
const IDLE = state_at('i', 0)
const AFTER_NOTICE = state_at('n', 200)

describe('meter.world_of', () => {
	it('reads α before any event and β after a notice', () => {
		expect([world_of(IDLE), world_of(AFTER_NOTICE)]).toStrictEqual([
			{ value: '0.571024', field: 'α' },
			{ value: '1.130426', field: 'β' },
		])
	})
})

describe('meter.nixie_char', () => {
	it('never spins the point and spins every tube while busy', () => {
		const busy = { api: HOST.api, grid: fresh_grid(), state: state_at('r', 12), tick: 12 }

		expect(nixie_char(busy, '0.571024', 1)).toStrictEqual({ ch: '.', is_spinning: false })
		expect(nixie_char(busy, '0.571024', 0).is_spinning).toBe(true)
	})
})

describe('meter.nixie_glow', () => {
	it('glows hot while spinning', () => {
		const frame = { api: HOST.api, grid: fresh_grid(), state: IDLE, tick: 0 }

		expect(nixie_glow(frame, true, 0)).toBe('255;200;120')
	})
})

describe('meter.divergence_meter', () => {
	it('names the α field beside the panel when idle', () => {
		const grid = fresh_grid()
		const { y } = HOST.layout.level_spot

		divergence_meter({ api: HOST.api, grid, state: IDLE, tick: 0 })
		expect(row_text(grid, y)).toContain('α ATTRACTOR FIELD')
	})
})
