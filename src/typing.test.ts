import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { typing } from './typing'

// joshuafolkken/kit#8917: STEINS;GATE while an event types — nothing moves when nothing types, and a
// lane rolling in spins digits about the board.

const { HOST, fresh_grid, state_at } = run_board_theme_addon_testing
const { rolling_letters, sparks, spinning_digits } = typing
const IDLE = state_at('i', 0)
const ROW = state_at('r', 30)

describe('typing', () => {
	it('leaves the board alone when nothing types', () => {
		const grid = fresh_grid()
		const frame = { api: HOST.api, grid, state: IDLE, tick: 30 }

		spinning_digits(frame)
		sparks(frame)
		rolling_letters(frame, IDLE.row)
		expect(grid).toStrictEqual(HOST.board)
	})

	it('spins digits and rolls letters while a lane types', () => {
		const grid = fresh_grid()
		const frame = { api: HOST.api, grid, state: ROW, tick: 30 }

		spinning_digits(frame)
		rolling_letters(frame, ROW.row, 8)
		expect(grid).not.toStrictEqual(HOST.board)
	})
})
