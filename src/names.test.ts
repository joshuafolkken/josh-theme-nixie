import { describe, expect, it } from 'vitest'
import { ADDON } from './index'

// The nixie add-on's names, read by kit's names table, and its opening's line.

describe('ADDON', () => {
	it('names the board nixie, also read as steinsgate and sg', () => {
		expect({ value: ADDON.value, aliases: ADDON.aliases }).toStrictEqual({
			value: 'nixie',
			aliases: ['steinsgate', 'sg'],
		})
	})

	it('types the built-in’s teletype line at the board’s letter pace', () => {
		expect(ADDON.def.intro).toStrictEqual({ line: 'SHALL WE PLAY A GAME?', letter_ms: 50 })
	})
})
