export const GOOGLE_CLIENT_ID =
	'614723179287-ebg1pcpd1cncqhmr2g85qcs5tfeekt94.apps.googleusercontent.com'
export const GOOGLE_CLIENT_SECRET = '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'

// seven GOOGLE_CLIENT_ID
// export const GOOGLE_CLIENT_ID =
// 	'1011476782824-gcrme9ucfher8d80vvd7dmoudbv2g8k1.apps.googleusercontent.com'
// export const GOOGLE_CLIENT_SECRET = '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'

export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
export const GOOGLE_INFO_BY_TOKEN_URL =
	'https://www.googleapis.com/oauth2/v2/userinfo?access_token='
export const APPLE_CLIENT_ID = 'com.exchangeweb.kai'
// dev: 7884632306
// test: 7581568017
// pre: 7934395920
// prod: 7598653830
export const TELEGRAM_BOT_ID =
	window.location.hostname === 'www.deebit.com'
		? '7598653830'
		: window.location.hostname.includes('-pre')
			? '7934395920'
			: '7581568017'
export const AUTH_TYPE = {
	APPLE: 'Apple',
	GOOGLE: 'Google',
	TELEGRAM: 'Telegram'
}
