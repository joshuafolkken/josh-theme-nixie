import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { giant } from './giant'

// joshuafolkken/kit#8917: STEINS;GATE's giant meter — a digit's cells and their bars, and the
// phases of a notice it spins and locks through.

const { HOST, fresh_grid, state_at } = run_board_theme_addon_testing
const { giant_digit, giant_meter, giant_phase, segments_at } = giant

describe('giant.segments_at', () => {
	it('finds the bars a cell belongs to', () => {
		expect(segments_at(0, 0)).toStrictEqual(['a', 'f'])
		expect(segments_at(8, 4)).toStrictEqual(['g', 'b', 'c'])
		expect(segments_at(4, 7)).toStrictEqual(['d'])
		expect(segments_at(4, 2)).toStrictEqual([])
	})
})

describe('giant.giant_digit', () => {
	it('draws a one lit on its right bars only', () => {
		const grid = fresh_grid()

		giant_digit(grid, { y: 10, x: 0 }, { ch: '1', style: 'L', ghost: 'G' })
		expect(grid[10]?.slice(0, 9).map(([, style]) => style)).toStrictEqual([
			'G',
			'G',
			'G',
			'G',
			'G',
			'G',
			'G',
			'L',
			'L',
		])
	})
})

describe('giant.giant_phase', () => {
	it('spins once the mail is in, locks after the peak, and is gone otherwise', () => {
		const phases = [0, 20, 60, 120].map((tick) => giant_phase(state_at('n', tick)))

		expect(phases).toStrictEqual([undefined, undefined, 'spin', 'lock'])
	})

	it('takes the area only while it plays', () => {
		const grid = fresh_grid()
		const idle = { api: HOST.api, grid, state: state_at('i', 0), tick: 0 }

		expect(giant_meter(idle)).toBe(false)
		expect(giant_meter({ ...idle, state: state_at('n', 120) })).toBe(true)
	})
})
