module.exports = {
	mode: "jit",
	purge: {
		enabled: true,
		content: ["*.php", "*.html"],
	},
	darkMode: false, // or 'media' or 'class'
	theme: {
		extend: {
			fontFamily: {
				gothamBook: ["gotham-book", "sans-serif"],
				gothamMedium: ["gotham-medium", "sans-serif"],
				gothamBold: ["gotham-bold", "sans-serif"],
				gothamBlack: ["gotham-black", "sans-serif"],
			},
			colors: {
				primaryColor: "#71BF44",
				primaryColorLight: "#99CA3C",
				secondaryColor: "#002637",
				greyText: "#4D4D4F",
				cardBgColor: "#E7E8E9",
				skyColor: "#1E60B5",
				bgBlack: '#00000047'
			},
			backgroundSize: {
				listImageSize: "1.2rem",
			},
			maxWidth: {
				"1/4": "25%",
				"1/2": "50%",
				"3/4": "75%",
			},
			zIndex: {
				"-1": "-1",
			},
		},
	},
	variants: {
		extend: {},
	},
	plugins: [],
};
