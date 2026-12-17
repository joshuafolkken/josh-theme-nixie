import { run_board_theme_addon_api, type ThemeAddon } from '@joshuafolkken/kit/theme'
import { sound } from './sound'
import { theme } from './theme'

// The package's one export kit reads: the nixie theme as an add-on — its names, its row of the theme
// definitions as data and its factory.

const { LETTER_MS } = run_board_theme_addon_api
const { NIXIE, NIXIE_END, NIXIE_LETTER } = sound

const ADDON: ThemeAddon<'nixie'> = {
	api: 1,
	value: 'nixie',
	aliases: ['steinsgate', 'sg'],
	def: {
		// The built-in's intro: the teletype line at the board's letter pace.
		intro: { line: 'SHALL WE PLAY A GAME?', letter_ms: LETTER_MS },
		sound: { palette: NIXIE, letter: NIXIE_LETTER, end: NIXIE_END },
	},
	factory: theme.theme,
}

export { ADDON }
