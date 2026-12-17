import { readFileSync } from 'node:fs'
import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { ADDON } from './index'
import { theme } from './theme'

// joshuafolkken/kit#8917: the STEINS;GATE theme draws the confirmed demo's frames (theme key 5), the
// snaps taken from kit's while it still had the theme built in.

const {
	HOST,
	demo_factory_of,
	expect_demo_check,
	expect_demo_snaps,
	expect_level_at_edge,
	level_moved,
	snaps_of,
} = run_board_theme_addon_testing
const SNAPS = snaps_of(readFileSync(new URL('__snapshots__/nixie-snaps.jsonl.gz', import.meta.url)))
// `LEVELS.nixie` and `ALLOWANCES.nixie` of kit's `run-board-theme-demo-allowance-fixture.ts`; the
// allowance is the level's own text, which the opening's digit noise may half cover.
const LEVELS = { nixie: /[αβ] ATTRACTOR FIELD|WORLD LINE SHIFTING…/u } as const
const ALLOWANCES = { nixie: level_moved(/ATTRACTOR FIELD|WORLD LINE/u) } as const
const DEMO_SNAP_COUNT = 72

describe('theme.theme', () => {
	it('matches the demo', () => {
		expect(SNAPS).toHaveLength(DEMO_SNAP_COUNT)
		expect_demo_snaps(demo_factory_of(ADDON), SNAPS, ALLOWANCES.nixie)
	})

	it('ends its level display at the rule’s right end', () => {
		expect(() => {
			expect_level_at_edge(ADDON.factory, SNAPS, LEVELS.nixie)
		}).not.toThrow()
	})

	it('builds every frame', () => {
		expect(() => {
			expect_demo_check(ADDON.factory)
		}).not.toThrow()
	}, 60_000)

	it('leaves its board unnamed, kit’s to name, and keeps the text as written', () => {
		const module = theme.theme(HOST.api)

		expect([module.name, module.board, module.capitals, module.spinner]).toStrictEqual([
			'STEINS;GATE',
			undefined,
			false,
			'0123456789',
		])
	})

	it('hands the host one frozen colors value, the same on every build', () => {
		const { colors } = theme.theme(HOST.api)

		expect(Object.isFrozen(colors)).toBe(true)
		expect(theme.theme(HOST.api).colors).toBe(colors)
	})
})
