import { run_board_theme_addon_api } from '@joshuafolkken/kit/theme'
import { describe, expect, it } from 'vitest'
import { sound } from './sound'

// The nixie add-on's sound, as data: its palette, and the letter and end its typing is written from —
// the relay click and the settled digit of kit's built-in voices (`run-board-sound-nixie.ts`).

const { beep, hiss, mix, one } = run_board_theme_addon_api
const { NIXIE, NIXIE_END, NIXIE_LETTER } = sound
const CLICK = mix(hiss(6, 2, 8917), beep(180, 30, 'sine', { decay_ms: 9 }), 0.6)
const SETTLE_LOW = beep(1568, 110, 'sine', { decay_ms: 45 })
const SETTLE_HIGH = beep(3136, 110, 'sine', { decay_ms: 45 })
const SETTLE = mix(SETTLE_LOW, SETTLE_HIGH, 0.2)

describe('sound', () => {
	it('names the palette after the theme', () => {
		expect(NIXIE.name).toBe('nixie')
	})

	it('types each letter as the relay click: a noise attack under a low ring, at peak 0.25', () => {
		expect(NIXIE_LETTER).toStrictEqual(one(0.25, CLICK))
	})

	it('ends a typed line with the settled digit: a clear high tone and its octave, at peak 0.2', () => {
		expect(NIXIE_END).toStrictEqual(one(0.2, SETTLE))
	})

	it('blinks a NOTICE with the letter’s click and settles a PROGRESS with the typed end’s tone', () => {
		expect(NIXIE.notice.blink?.layers).toStrictEqual(NIXIE_LETTER.layers)
		expect(NIXIE.progress_end?.layers).toStrictEqual(NIXIE_END.layers)
		expect(NIXIE.notice.ms).toBeUndefined()
	})
})
