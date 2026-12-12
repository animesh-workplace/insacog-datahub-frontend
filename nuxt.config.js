const ROUTER_BASE = process.env.ROUTER_BASE || '/insacog/'
const ROUTER_BASE_TRIMMED = ROUTER_BASE.replace(/\/+$/, '')
const API_BASE_URL = process.env.BASE_URL || `${ROUTER_BASE_TRIMMED}/api`
const INTERNAL_API_URL = process.env.INTERNAL_API_URL || API_BASE_URL
const COOKIE_SECURE = process.env.COOKIE_SECURE !== 'false'

export default {
	target: 'server',
	loading: false,
	env: {
		ROUTER_BASE,
		BASE_URL: API_BASE_URL,
		WS_BASE_URL: process.env.WS_BASE_URL || '',
	},
	server: {
		port: Number(process.env.PORT) || 3002,
		host: process.env.HOST || '0.0.0.0',
	},
	/*
	 ** Headers of the page
	 ** See https://nuxtjs.org/api/configuration-head
	 */
	head: {
		htmlAttrs: { lang: 'en' },
		title: 'INSACOG DataHub | National Institute of Biomedical Genomics',
		meta: [
			{ charset: 'utf-8' },
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1',
			},
			{
				hid: 'description',
				name: 'description',
				content:
					'INSACOG DataHub at BRIC-NIBMG stores and analyzes SARS-CoV-2 whole-genome sequences across India to monitor viral variants and lineages.',
			},
			{
				hid: 'robots',
				name: 'robots',
				content: 'index, follow',
			},
			{
				name: 'theme-color',
				content: '#ffffff',
			},
			{
				name: 'apple-mobile-web-app-title',
				content: 'INSACOG DataHub',
			},
			// Open Graph / Facebook
			{
				hid: 'og:locale',
				property: 'og:locale',
				content: 'en_IN',
			},
			{
				hid: 'og:site_name',
				property: 'og:site_name',
				content: 'INSACOG DataHub',
			},
			{
				hid: 'og:type',
				name: 'og:type',
				property: 'og:type',
				content: 'website',
			},
			{
				hid: 'og:url',
				name: 'og:url',
				property: 'og:url',
				content: 'https://research.nibmg.ac.in/insacog/',
			},
			{
				hid: 'og:title',
				name: 'og:title',
				property: 'og:title',
				content:
					'INSACOG DataHub | National Institute of Biomedical Genomics',
			},
			{
				hid: 'og:description',
				name: 'og:description',
				property: 'og:description',
				content:
					'INSACOG DataHub at BRIC-NIBMG stores and analyzes SARS-CoV-2 whole-genome sequences across India to monitor viral variants and lineages.',
			},
			{
				hid: 'og:image',
				name: 'og:image',
				property: 'og:image',
				content:
					'https://research.nibmg.ac.in/insacog/og_image.png',
			},
			{
				hid: 'og:image:width',
				property: 'og:image:width',
				content: '1200',
			},
			{
				hid: 'og:image:height',
				property: 'og:image:height',
				content: '630',
			},
			{
				hid: 'og:image:alt',
				property: 'og:image:alt',
				content:
					'INSACOG DataHub — Indian SARS-CoV-2 Genomics Consortium',
			},
			// Twitter
			{
				hid: 'twitter:card',
				name: 'twitter:card',
				property: 'twitter:card',
				content: 'summary_large_image',
			},
			{
				hid: 'twitter:url',
				name: 'twitter:url',
				property: 'twitter:url',
				content: 'https://research.nibmg.ac.in/insacog/',
			},
			{
				hid: 'twitter:title',
				name: 'twitter:title',
				property: 'twitter:title',
				content:
					'INSACOG DataHub | National Institute of Biomedical Genomics',
			},
			{
				hid: 'twitter:description',
				name: 'twitter:description',
				property: 'twitter:description',
				content:
					'INSACOG DataHub at BRIC-NIBMG stores and analyzes SARS-CoV-2 whole-genome sequences across India to monitor viral variants and lineages.',
			},
			{
				hid: 'twitter:image',
				name: 'twitter:image',
				property: 'twitter:image',
				content:
					'https://research.nibmg.ac.in/insacog/og_image.png',
			},
			{
				hid: 'twitter:image:alt',
				name: 'twitter:image:alt',
				content:
					'INSACOG DataHub — Indian SARS-CoV-2 Genomics Consortium',
			},
		],
		link: [
			{
				hid: 'canonical',
				rel: 'canonical',
				href: 'https://research.nibmg.ac.in/insacog/',
			},
			{
				rel: 'icon',
				type: 'image/png',
				sizes: '96x96',
				href: `${ROUTER_BASE_TRIMMED}/favicon-96x96.png`,
			},
			{
				rel: 'icon',
				type: 'image/svg+xml',
				href: `${ROUTER_BASE_TRIMMED}/favicon.svg`,
			},
			{
				rel: 'shortcut icon',
				href: `${ROUTER_BASE_TRIMMED}/favicon.ico`,
			},
			{
				rel: 'apple-touch-icon',
				sizes: '180x180',
				href: `${ROUTER_BASE_TRIMMED}/apple-touch-icon.png`,
			},
			{
				rel: 'manifest',
				href: `${ROUTER_BASE_TRIMMED}/site.webmanifest`,
			},
		],
		script: [
			{
				hid: 'json-ld-schema',
				type: 'application/ld+json',
				innerHTML: JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'WebSite',
					name: 'INSACOG DataHub',
					alternateName: 'Indian SARS-CoV-2 Genomics Consortium DataHub',
					url: 'https://research.nibmg.ac.in/insacog/',
					description:
						'INSACOG DataHub at BRIC-NIBMG stores and analyzes SARS-CoV-2 whole-genome sequences across India to monitor viral variants and lineages.',
					publisher: {
						'@type': 'Organization',
						name: 'BRIC-NIBMG (National Institute of Biomedical Genomics)',
						url: 'https://www.nibmg.ac.in/',
					},
				}),
			},
		],
		__dangerouslyDisableSanitizersByTagID: {
			'json-ld-schema': ['innerHTML'],
		},
		// script: [
		// 	{
		// 		async: true,
		// 		defer: true,
		// 		type: 'text/javascript',
		// 		src: 'https://research.nibmg.ac.in/umami/umami.js',
		// 		'data-website-id': '299b2805-f1e4-43a0-b240-e27c7eb5c27b',
		// 	},
		// ],
	},
	/*
	 ** Global CSS
	 */
	css: [
		// 'animate.css/animate.css',
		'vuesax/dist/vuesax.css',
		'biings-ds/build/bds.css',
		'static/css/style.css',
	],
	/*
	 ** Plugins to load before mounting the App
	 ** https://nuxtjs.org/guide/plugins
	 */
	plugins: [
		'@/plugins/vuesax',
		// '@/plugins/vue-typed',
		// '@/plugins/vue-moment',
		'@/plugins/v-clipboard',
		// '@/plugins/vue-composition',
		// '@/plugins/v-click-outside',
		// { src: '@/plugins/vue-chart', ssr: false },
		{ src: '@/plugins/vue-flickity', ssr: false },
		{ src: '@/plugins/vue-websocket', ssr: false },
		// { src: '@/plugins/vue-localstorage', ssr: false },
		// { src: '@/plugins/vue-sessionstorage', ssr: false },
	],
	/*
	 ** Auto import components
	 ** See https://nuxtjs.org/api/configuration-components
	 */
	components: false,
	/*
	 ** Nuxt.js dev-modules
	 */
	buildModules: ['@nuxtjs/svg', '@nuxtjs/device', '@nuxtjs/composition-api/module'],
	device: {
		refreshOnResize: true,
	},
	/*
	 ** Nuxt.js modules
	 */
	modules: [
		'@nuxtjs/auth',
		'@nuxtjs/axios',
		// 'nuxt-validate',
		'@nuxtjs/dayjs',
		'@nuxtjs/dotenv',
		// 'cookie-universal-nuxt',
		['nuxt-buefy', { materialDesignIcons: false }],
	],

	/*
	 ** Axios module configuration
	 ** See https://axios.nuxtjs.org/options
	 */
	axios: {
		baseURL: INTERNAL_API_URL,
		browserBaseURL: API_BASE_URL,
	},
	/*
	 ** Nuxt validate module configuration
	 */
	nuxtValidate: {
		lang: 'en',
	},
	/*
	 ** Nuxt router module configuration
	 */
	router: {
		base: ROUTER_BASE,
	},
	/*
	 ** Nuxt auth module configuration
	 */
	auth: {
		localStorage: false,
		cookie: {
			options: {
				expires: 7,
				path: ROUTER_BASE,
				sameSite: 'lax',
				secure: COOKIE_SECURE,
			},
		},
		strategies: {
			local: {
				endpoints: {
					user: false,
					logout: false,
					login: { url: '/', method: 'post', propertyName: 'token' },
				},
				tokenType: 'JWT',
				tokenRequired: true,
			},
		},
		redirect: {
			home: '/upload',
			callback: false,
			login: '/',
			logout: '/',
		},
	},
	/*
	 ** Build configuration
	 ** See https://nuxtjs.org/api/configuration-build/
	 */
	build: {
		extractCSS: true,
		transpile: [/echarts/, /zrender/],
		babel: {
			plugins: [
				['@babel/plugin-proposal-optional-chaining', { loose: true }],
				[
					'@babel/plugin-proposal-nullish-coalescing-operator',
					{ loose: true },
				],
			],
		},
	},
}
