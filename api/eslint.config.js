import js from '@eslint/js';
import globals from 'globals';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
	js.configs.recommended,
	prettierRecommended,
	{
		languageOptions: {
			ecmaVersion: 2021,
			sourceType: 'module',
			globals: globals.nodeBuiltin,
		},
		rules: {
			'no-prototype-builtins': 'off',
			'prefer-const': 'error',
			'no-useless-concat': 'error',
			'prefer-template': 'error',
		},
	},
];
