import { describe, it, expect } from 'vitest';
import { formatValue } from '../formatting';

describe('formatValue', () => {
	it('Should format a value with number and format', () => {
		let columnFormat = {
			valueType: 'number',
			formatCode: '#,##0.00'
		};
		expect(formatValue(3.14159, columnFormat)).toStrictEqual('3.14');
		expect(formatValue(3, columnFormat)).toStrictEqual('3.00');
		expect(formatValue(3000.1, columnFormat)).toStrictEqual('3,000.10');
	});

	it('Should render the en-dash placeholder for null/undefined values', () => {
		let columnFormat = {
			valueType: 'number',
			formatCode: '#,##0.00'
		};
		expect(formatValue(null, columnFormat)).toStrictEqual('–');
		expect(formatValue(undefined, columnFormat)).toStrictEqual('–');
	});
});
