/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./index.html', './src/**/*.{vue,js}'],
	// corePlugins: {
	// 	preflight: false
	// },
	theme: {
		screens: {
			ph: { max: '744px' }, // phone
			pd: { max: '1200px', min: '744px' }, // ipad
			pdph: { max: '1200px' }, // pdph
			web: { min: '1200px' } // web
		},
		extend: {
			colors: {
				primary: 'var(--color-primary)',
				secondary: 'var(--color-secondary)',
				success: 'var(--color-success)',
				danger: 'var(--color-danger)',
				't-1': 'var(--color-text-1)',
				't-2': 'var(--color-text-2)',
				't-3': 'var(--color-text-3)',
				't-4': 'var(--color-text-4)',
				'bg-1': 'var(--color-bg-1)',
				'border-1': 'var(--color-border-1)',
				'always-black': 'var(--color-always-black)',
				'always-white': 'var(--color-always-white)',
				'text-primary': 'var(--color-text-primary)',
				'text-secondary': 'var(--color-text-secondary)',
				'text-tertiary': 'var(--color-text-tertiary)',
				'text-description': 'var(--color-text-description)',
				'text-tips': 'var(--color-text-tips)',
				'text-disabled': 'var(--color-text-disabled)',
				'text-inverse-primary': 'var(--color-text-inverse-primary)',
				'text-inverse-secondary': 'var(--color-text-inverse-secondary)',
				'text-inverse-tertiary': 'var(--color-text-inverse-tertiary)',
				'text-error': 'var(--color-text-error)',
				'text-warning': 'var(--color-text-warning)',
				'text-success': 'var(--color-text-success)',
				'text-brand': 'var(--color-text-brand)',
				'text-cue': 'var(--color-text-cue)',
				'background-primary': 'var(--color-background-primary)',
				'background-primary-m': 'var(--color-background-primary-m)',
				'background-secondary': 'var(--color-background-secondary)',
				'background-tertiary': 'var(--color-background-tertiary)',
				'background-disabled': 'var(--color-background-disabled)',
				'background-pop-ups': 'var(--color-background-pop-ups)',
				'background-inverse-primary': 'var(--color-background-inverse-primary)',
				'background-inverse-disabled': 'var(--color-background-inverse-disabled)',
				'background-input': 'var(--color-background-input)',
				'background-tooltip': 'var(--color-background-tooltip)',
				'background-top-tooltip': 'var(--color-background-top-tooltip)',
				'background-mask': 'var(--color-background-mask)',
				'border-gutter': 'var(--color-border-gutter)',
				'border-subtle': 'var(--color-border-subtle)',
				'border-strong': 'var(--color-border-strong)',
				'border-menu': 'var(--color-border-menu)',
				'border-input': 'var(--color-border-input)',
				'border-button_strong': 'var(--color-border-button_strong)',
				'border-button_line': 'var(--color-border-button_line)',
				'link-default': 'var(--color-link-default)',
				'link-hover': 'var(--color-link-hover)',
				'link-pressed': 'var(--color-link-pressed)',
				'link-disable': 'var(--color-link-disable)',
				'function-buy': 'var(--color-function-buy)',
				'function-buy-hover': 'var(--color-function-buy-hover)',
				'function-buy-active': 'var(--color-function-buy-active)',
				'function-buy-disabled': 'var(--color-function-buy-disabled)',
				'function-buy-light-background': 'var(--color-function-buy-light-background)',
				'function-buy-volume': 'var(--color-function-buy-volume)',
				'function-sell': 'var(--color-function-sell)',
				'function-sell-hover': 'var(--color-function-sell-hover)',
				'function-sell-active': 'var(--color-function-sell-active)',
				'function-sell-disabled': 'var(--color-function-sell-disabled)',
				'function-sell-light-background': 'var(--color-function-sell-light-background)',
				'function-sell-volume': 'var(--color-function-sell-volume)',
				'function-brand': 'var(--color-function-brand)',
				'function-brand-hover': 'var(--color-function-brand-hover)',
				'function-brand-active': 'var(--color-function-brand-active)',
				'function-brand-disabled': 'var(--color-function-brand-disabled)',
				'function-brand-soft': 'var(--color-function-brand-soft)',
				'function-brand-light1-background': 'var(--color-function-brand-light1-background)',
				'function-brand-light2-background': 'var(--color-function-brand-light2-background)',
				'function-brand-volume': 'var(--color-function-brand-volume)',
				'function-trading-yel': 'var(--color-function-trading-yel)',
				'function-trading-pur': 'var(--color-function-trading-pur)',
				'function-trading-pink': 'var(--color-function-trading-pink)',
				'pay-mercantilbankpanama': 'var(--color-pay-mercantilbankpanama)',
				'pay-mony': 'var(--color-pay-mony)',
				'pay-zinli': 'var(--color-pay-zinli)',
				'pay-banktransfer(dubai)': 'var(--color-pay-banktransferdubai)',
				'pay-acleda': 'var(--color-pay-acleda)',
				'pay-aba': 'var(--color-pay-aba)',
				'pay-khqr': 'var(--color-pay-khqr)',
				'pay-wingmoney': 'var(--color-pay-wingmoney)',
				'pay-canadia': 'var(--color-pay-canadia)',
				'pay-bankofamerica': 'var(--color-pay-bankofamerica)',
				'pay-skrill(moneybookers)': 'var(--color-pay-skrillmoneybookers)',
				'pay-bankofgeorgia': 'var(--color-pay-bankofgeorgia)',
				'pay-gold': 'var(--color-pay-gold)',
				'pay-paytm': 'var(--color-pay-paytm)',
				'pay-upi': 'var(--color-pay-upi)',
				'pay-paypal': 'var(--color-pay-paypal)',
				'pay-paynow': 'var(--color-pay-paynow)',
				'pay-qiwi': 'var(--color-pay-qiwi)',
				'pay-interac': 'var(--color-pay-interac)',
				'pay-westernunion': 'var(--color-pay-westernunion)',
				'pay-swift': 'var(--color-pay-swift)',
				'pay-imps': 'var(--color-pay-imps)',
				'pay-banktransfer(chile)': 'var(--color-pay-banktransferchile)',
				'pay-banktransfer(peru)': 'var(--color-pay-banktransferperu)',
				'pay-banktransfer(argentina)': 'var(--color-pay-banktransferargentina)',
				'pay-yape': 'var(--color-pay-yape)',
				'pay-plin': 'var(--color-pay-plin)',
				'pay-mercadopago': 'var(--color-pay-mercadopago)',
				'pay-modosmart': 'var(--color-pay-modosmart)',
				'pay-wechat': 'var(--color-pay-wechat)',
				'pay-alipay': 'var(--color-pay-alipay)',
				'always-w72': 'var(--color-always-w72)',
				'always-w64': 'var(--color-always-w64)',
				'always-w48': 'var(--color-always-w48)',
				'always-w40': 'var(--color-always-w40)',
				'always-w32': 'var(--color-always-w32)',
				'always-w20': 'var(--color-always-w20)',
				'always-w12': 'var(--color-always-w12)',
				'text-ochre': 'var(--color-text-ochre)',
				'background-blue-soft': 'var(--color-background-blue-soft)',
				'background-blue-hard': 'var(--color-background-blue-hard)',
				'background-purple-soft': 'var(--color-background-purple-soft)',
				'background-purple-hard': 'var(--color-background-purple-hard)',
				'background-menu': 'var(--color-background-menu)',
				'background-BD-bd-10': 'var(--color-background-BD-bd-10)'
			},
			fontFamily: {
				light: ['HarmonyOS Sans SC Light'],
				regular: ['HarmonyOS Sans SC Regular'],
				medium: ['HarmonyOS Sans SC Medium'],
				bold: ['HarmonyOS Sans SC Bold']
			},
			fontSize: {
				xs: ['12px'],
				sm: ['14px'],
				base: ['16px'],
				lg: ['24px'],
				xl: ['40px'],
				'2xl': ['50px']
			},
			container: {
				center: true,
				padding: {
					DEFAULT: '16px'
				}
			},
			flexBasis: {
				'1/7': '14.2857143%',
				'2/7': '28.5714286%',
				'3/7': '42.8571429%',
				'4/7': '57.1428571%',
				'5/7': '71.4285714%',
				'6/7': '85.7142857%'
			},
			borderColor: {
				DEFAULT: 'var(--color-border-1)'
			},
			backgroundColor: {
				DEFAULT: 'var(--color-bg-1)',
				secondary: 'rgba(0, 117, 255, 0.10)'
			},
			keyframes: {
				'height-hide': {
					'0%': { height: '100%' },
					'50%': { height: '70%' },
					'100%': { height: '0%' }
				},
				'height-show': {
					'0%': { height: 'auto' },
					'50%': { height: '30%' },
					'100%': { height: '100%' }
				}
			},
			animation: {
				'sidebar-height-hide': '.3s ease',
				'sidebar-height-show': '.3s ease'
			},
			boxShadow: {
				menu: '0px 8px 8px 0px rgba(24, 26, 32, 0.08)',
				'bd-buy': 'inset 2px 0 var(--color-function-buy)',
				'bd-sell': 'inset 2px 0 var(--color-function-sell)'
			}
		}
	},
	plugins: []
}
