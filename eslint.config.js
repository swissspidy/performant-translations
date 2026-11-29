import wpScriptsConfig from '@wordpress/scripts/config/eslint.config.cjs';

export default [
	...wpScriptsConfig,
	{
		ignores: [ 'build-cs/**' ],
	},
];
