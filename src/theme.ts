import {
	run_board_theme_addon_api,
	type EventKey,
	type Grid,
	type ThemeApi,
	type ThemeColors,
	type ThemeModule,
	type ThemeState,
} from '@joshuafolkken/kit/theme'
import { data, type NixieDraw } from './data'
import { ending } from './ending'
import { giant } from './giant'
import { idle } from './idle'
import { mail } from './mail'
import { meter } from './meter'
import { notice } from './notice'
import { opening } from './opening'
import { shift } from './shift'
import { typing } from './typing'

// The STEINS;GATE theme (joshuafolkken/kit#8917), ported from the confirmed theme demo.
// Idle: the divergence meter in the panel, flush with the rules' right end; tubes breathe.
// PROGRESS: the meter spins and locks on an α value; letters roll in; a ripple of digits crosses.
// ROW: every digit on the board spins, sparks fly, the lane rolls in; a full world line shift.
// NOTICE: a D-mail — discharges cross the whole area, the board dissolves into digits, the screen
// flashes three times and tears for over a second, and the meter locks on a β value.

const { notice_trace } = run_board_theme_addon_api
const { COLOR } = data
const { nixie_ending } = ending
const { giant_meter } = giant
const { idle_current, idle_misread, idle_noise, is_current_moving, is_idle } = idle
const { divergence_meter, meter_next } = meter
const {
	aftershocks,
	discharge,
	dissolve,
	is_aftershock,
	is_band_moving,
	is_settle_moving,
	resettle,
} = notice
const { nixie_opening } = opening
const { is_ripple_moving, ripple, world_line_shift } = shift
const { rolling_letters, sparks, spinning_digits } = typing

// A new lane's newest eight letters roll.
const ROW_TAIL = 8

// Frozen: the host caches each role's style on the colors' identity (`role_style`).
const COLORS: ThemeColors = Object.freeze({
	body: '255;140;45',
	rule: '120;55;15',
	ok: '255;200;110',
	red: '255;80;50',
	warn: '255;215;130',
	hi: '255;235;200',
	type: '255;225;170',
	notice: COLOR.label,
	// The marks' tones: info, idle, waiting on a person.
	info: '255;175;110',
	idle: '160;85;30',
	human: '255;120;150',
})

const NOTES: Partial<Record<EventKey, string>> = {
	a: 'notice, progress, new lane, progress — every effect in turn',
	n: 'D-MAIL arrives · the meter takes the whole area in giant digits, spins, then locks digit by digit on β · flashes, tears',
	p: 'the meter spins, locks on an α value · letters roll in · a ripple of digits crosses',
	r: 'every digit spins, sparks fly, the lane rolls in · a world line shift · α world line',
	i: 'tubes breathe and flicker · every 6 s a current runs along the rules and the tubes swell · a digit misreads · a row slips',
}

// While an event types: the trace, the spinning digits, the board dissolving and the letters rolling.
function typing_layers(frame: NixieDraw): void {
	const { grid, state } = frame

	notice_trace(grid, state, COLOR.label)
	spinning_digits(frame)
	sparks(frame)
	dissolve(frame)
	resettle(frame)
	rolling_letters(frame, state.notice_text)
	rolling_letters(frame, state.progress)
	rolling_letters(frame, state.row, ROW_TAIL)
}

// Over everything: the discharges, the idle life, and what an event leaves behind.
function closing_layers(frame: NixieDraw): void {
	discharge(frame)
	idle_noise(frame)
	idle_current(frame)
	idle_misread(frame)
	ripple(frame)
	aftershocks(frame)
	world_line_shift(frame)
}

function steins_gate(api: ThemeApi, grid: Grid, state: ThemeState, tick: number): void {
	const frame = { api, grid, state, tick }

	typing_layers(frame)

	if (!giant_meter(frame)) {
		divergence_meter(frame)
		mail.mail(frame)
	}

	closing_layers(frame)
}

function theme(api: ThemeApi): ThemeModule {
	return {
		name: 'STEINS;GATE',
		// The lab's PC and phone screens: text as written.
		capitals: false,
		spinner: '0123456789',
		notes: NOTES,
		colors: COLORS,
		opening: nixie_opening(api),
		ending: nixie_ending(api),
		draw: (grid, state, tick) => {
			steins_gate(api, grid, state, tick)
		},
		// Until the idle life is back (`idle.ts`) and a notice's aftershocks end.
		playing: (state) => !is_idle(state) || is_aftershock(state.notice),
		// The ripple's band, the NOTICE's bands and the idle current cross between ticks; the NOTICE's
		// afterglow settles back a cell at a time.
		moving: (state) =>
			is_ripple_moving(state, api.layout.w) ||
			is_band_moving(state) ||
			is_settle_moving(state) ||
			is_current_moving(state, api.layout.edge),
		// The tubes' breath fades between ticks: a frame only where a written color changes.
		next_change: (state) => meter_next(api, state),
	}
}

const theme_module = { theme }

export { theme_module as theme }
