import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { mail as mail_module } from './mail'

// joshuafolkken/kit#8917: STEINS;GATE's D-mail window — its bytes arrive with the notice, those not
// yet in shown as dots, and the window shows only while the mail comes in.

const { HOST, fresh_grid, row_text, state_at } = run_board_theme_addon_testing
const { bytes_of, mail, mail_line } = mail_module

describe('mail.mail_line', () => {
	it('spaces a row of twelve bytes, dots for those not yet in', () => {
		expect(mail_line(0, 3)).toBe('# 8 8 · · · · · · · · ·')
	})
})

describe('mail.bytes_of', () => {
	it('fills all 36 bytes by the time the giant meter takes over', () => {
		const { notice } = state_at('n', 50)

		expect(bytes_of({ ...notice, length: notice.total })).toBe(36)
		expect(bytes_of({ ...notice, length: 0 })).toBe(0)
	})
})

describe('mail.mail', () => {
	it('opens the window early in the notice and not afterward', () => {
		const early = fresh_grid()
		const late = fresh_grid()

		mail({ api: HOST.api, grid: early, state: state_at('n', 20), tick: 20 })
		mail({ api: HOST.api, grid: late, state: state_at('n', 80), tick: 80 })
		expect(row_text(early, HOST.layout.area_top)).toContain('┌─ D-MAIL ')
		expect(late).toStrictEqual(HOST.board)
	})
})
