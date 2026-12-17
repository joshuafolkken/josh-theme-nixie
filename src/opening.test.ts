import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { opening as opening_module } from './opening'

// joshuafolkken/kit#8917: STEINS;GATE's opening — a tube spins, flashes white as it locks, then
// glows; the board settles from the top, the area last.

const { HOST, fresh_grid, state_at } = run_board_theme_addon_testing
const { layout } = HOST
const { SG_OPEN, nixie_opening, settle_at, warm_glow } = opening_module

describe('opening.warm_glow', () => {
	it('spins hot, flashes white for two ticks, then glows on four ticks in eight', () => {
		const white = '255;255;255'

		expect([39, 40, 41, 42, 46].map((tick) => warm_glow(tick, 40))).toStrictEqual([
			'255;200;120',
			white,
			white,
			'255;170;60',
			'255;150;40',
		])
	})
})

describe('opening.settle_at', () => {
	it('settles the rows from the top first and the area last', () => {
		const top = settle_at(layout, 0, 0)
		const area = settle_at(layout, 0, layout.area_top)

		expect(top).toBeGreaterThanOrEqual(SG_OPEN.roll)
		expect(area).toBeGreaterThanOrEqual(SG_OPEN.area)
	})
})

describe('opening.nixie_opening', () => {
	it('plays for its ticks and leaves the board as it was once done', () => {
		const opening = nixie_opening(HOST.api)
		const grid = fresh_grid()

		// Once done the opening reads no state; the testing entry plays no opening key, so idle stands in.
		opening.draw(grid, SG_OPEN.done, state_at('i', SG_OPEN.done))
		expect(opening.ticks).toBe(130)
		expect(grid).toStrictEqual(HOST.board)
	})
})
