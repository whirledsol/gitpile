import { createTheme } from '@mui/material/styles';
import { blue, purple } from '@mui/material/colors';
import { OverpassMono } from './fonts';

const theme = createTheme({
	palette: {
		mode: 'dark',
		primary: {
			main: blue[300],
			offwhite: '#ababae'
		},
		secondary: {
			main: purple[300],
		},
		background: {
			default: '#040d21',
			paper: '#13161f'
		}
	},
	typography: {
		fontFamily: 'OverpassMono, Arial',
	},
	components: {
		MuiCssBaseline: {
			styleOverrides: {
				'@font-face': [OverpassMono],
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					margin: '1rem',
					padding: '1rem'
				}
			}
		},
		MuiIcon: {
			styleOverrides: {
				root: {
					width: 'auto'
				}
			}
		},
		MuiDivider: {
			styleOverrides: {
				vertical: {
					margin: '0 5px'
				}
			}
		},
		MuiPopover: {
			styleOverrides: {
				paper: {
					border: '1px solid #eee'
				}
			}
		},
		MuiToggleButton: {
			styleOverrides: {
				root: {
					padding: 0,
					textTransform: 'none'
				}
			}
		},
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: 'none'
				}
			}
		}
	},
	spacing: factor => `${0.5 * factor}rem`,
});

export default theme;