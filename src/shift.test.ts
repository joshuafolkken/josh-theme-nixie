import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { data } from './data'
import { shift } from './shift'

// joshuafolkken/kit#8917: STEINS;GATE's world line shift — the ticks it flashes on, and the ripple
// and shift only after an event has landed.

const { HOST, fresh_grid, state_at } = run_board_theme_addon_testing
const { SHIFTS } = data
const { is_flash_tick, ripple, world_line_shift } = shift

describe('shift.is_flash_tick', () => {
	it('flashes a notice on ticks 0, 3 and 6, a row on 0, a progress never', () => {
		const ticks = [0, 1, 3, 6, 9]
		const { notice, row, progress } = SHIFTS

		expect(ticks.filter((since) => notice && is_flash_tick(notice, since))).toStrictEqual([0, 3, 6])
		expect(ticks.filter((since) => row && is_flash_tick(row, since))).toStrictEqual([0])
		expect(ticks.filter((since) => progress && is_flash_tick(progress, since))).toStrictEqual([])
	})
})

describe('shift layers', () => {
	it('leave an idle board alone', () => {
		const grid = fresh_grid()
		const frame = { api: HOST.api, grid, state: state_at('i', 0), tick: 0 }

		ripple(frame)
		world_line_shift(frame)
		expect(grid).toStrictEqual(HOST.board)
	})

	it('shift the board just after a lane lands', () => {
		const state = state_at('r', 10 + HOST.layout.row_text.length)
		const grid = fresh_grid()

		world_line_shift({ api: HOST.api, grid, state, tick: state.tick })
		expect(state.since).toBeLessThan(10)
		expect(grid).not.toStrictEqual(HOST.board)
	})
})
