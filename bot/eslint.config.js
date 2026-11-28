import js from '@eslint/js';
import globals from 'globals';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

// ignore unused exports default
export default [
	js.configs.recommended,
	prettierRecommended,
	{
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: globals.nodeBuiltin,
		},
		rules: {
			'no-prototype-builtins': 'off',
			'prefer-const': 'error',
		},
	},
];
