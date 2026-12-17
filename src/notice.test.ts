import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { notice } from './notice'

// joshuafolkken/kit#8917: STEINS;GATE's D-mail — the discharges' path stays in the area, and the
// notice's layers stay off an idle board.

const { HOST, fresh_grid, state_at } = run_board_theme_addon_testing
const { layout } = HOST
const { aftershocks, bolt_char, discharge, dissolve, next_y, resettle } = notice

describe('notice.next_y', () => {
	it('steps up, down or along, never out of the area', () => {
		expect(next_y(layout, layout.area_top, 0.1)).toBe(layout.area_top)
		expect(next_y(layout, layout.area_end, 0.9)).toBe(layout.area_end)
		expect(next_y(layout, layout.area_top, 0.9)).toBe(layout.area_top + 1)
		expect(next_y(layout, layout.area_top + 1, 0.5)).toBe(layout.area_top + 1)
	})
})

describe('notice.bolt_char', () => {
	it('draws a rise, a fall or a level stretch', () => {
		expect([bolt_char(4, 5), bolt_char(6, 5), bolt_char(5, 5)]).toStrictEqual(['╱', '╲', '─'])
	})
})

describe('notice layers', () => {
	it('leave an idle board alone', () => {
		const grid = fresh_grid()
		const frame = { api: HOST.api, grid, state: state_at('i', 0), tick: 0 }

		dissolve(frame)
		discharge(frame)
		resettle(frame)
		aftershocks(frame)
		expect(grid).toStrictEqual(HOST.board)
	})

	it('dissolve the board while a notice types', () => {
		const grid = fresh_grid()

		dissolve({ api: HOST.api, grid, state: state_at('n', 80), tick: 80 })
		expect(grid).not.toStrictEqual(HOST.board)
	})
})
