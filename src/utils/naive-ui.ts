import { GlobalThemeOverrides } from 'naive-ui'
/**
 * @type import('naive-ui').GlobalThemeOverrides
 */
export const darkThemeOverrides: GlobalThemeOverrides = {
	Button: {
		primaryColor: 'var(--color-function-brand)',
		fontSizeLarge: '14px',
		heightMedium: '32px',
		heightSmall: '24px',
		borderRadiusLarge: '4px',
		borderRadiusMedium: '4px',
		borderRadiusSmall: '4px'
	},
	Slider: {
		handleSize: '0px',
		railColor: 'var(--color-border-subtle)', // 修改轨道颜色
		railColorHover: 'var(--color-border-subtle)',
		fillColor: 'var(--color-text-primary)', // 修改填充颜色
		fillColorHover: 'var(--color-text-primary)',
		dotColor: 'var(--color-background-primary)',
		dotBorder: '2px solid var(--color-border-subtle)',
		dotBorderActive: '2px solid var(--color-text-primary)'
	},
	Checkbox: {
		checkMarkColor: 'var(--color-text-inverse-primary)',
		colorChecked: 'var(--color-text-primary)',
		colorDisabledChecked: 'var(--color-text-disabled)',
		textColor: 'var(--color-text-primary)',
		border: '2px solid var(--color-text-tertiary)',
		borderChecked: '2px solid var(--color-text-primary)',
		borderFocus: '2px solid var(--color-text-primary)',
		textColorDisabled: 'var(--color-text-disabled)',
		borderDisabled: 'var(--color-text-disabled)',
		borderDisabledChecked: 'var(--color-text-disabled)',
		checkMarkColorDisabled: 'var(--color-text-disabled)',
		checkMarkColorDisabledChecked: '#000',
		boxShadowFocus: '0',
		labelPadding: '0 4px',
		fontSizeMedium: '12px',
		sizeMedium: '14px'
	},
	Radio: {
		dotColorActive: 'var(--color-bg-1)',
		border: '1px solid ',
		boxShadow: 'inset 0 0 0 1px var(--color-text-primary)',
		boxShadowHover: 'inset 0 0 0 1px var(--color-border-1)',
		boxShadowFocus: 'inset 0 0 0 1px var(--color-border-1)',
		borderChecked: '1px solid var(--color-border-1)',
		borderFocus: '1px solid var(--color-border-1)'
	},
	Switch: {
		switchButton: '#1C1D1F',
		railColor: '#38393D',
		railColorActive: '#F7F7FA',
		buttonBoxShadow:
			'0px 0px 2px 0px rgba(0, 0, 0, 0.20), 0px 2px 11.5px 0px rgba(0, 0, 0, 0.08), -1px 2px 2px 0px rgba(0, 0, 0, 0.10)'
	},
	Tabs: {
		barColor: 'var(--color-text-primary)',
		tabTextColorActiveLine: 'var(--color-text-primary)',
		tabTextColorHoverLine: 'var(--color-text-primary)',
		tabTextColorLine: 'var(--color-text-tertiary)',
		tabPaddingLargeLine: '12px 0',
		tabGapLargeLine: '16px'
	},
	Pagination: {
		buttonBorder: 0,
		buttonBorderHover: 0,
		buttonBorderPressed: 0,
		itemBorder: 0,
		itemBorderHover: 0,
		itemBorderPressed: 0,
		itemBorderActive: 0,
		itemBorderDisabled: 0,
		itemTextColor: 'var(--color-text-primary)',
		itemTextColorHover: 'var(--color-text-primary)',
		itemTextColorPressed: 'var(--color-text-primary)',
		itemTextColorActive: 'var(--color-text-primary)'
	},
	Input: {
		borderHover: 0,
		borderFocus: 0,
		boxShadowFocus: 0
	},
	DatePicker: {
		itemColorActive: 'var(--color-text-primary)',
		itemTextColorCurrent: 'var(--color-text-primary)',
		panelColor: 'var(--color-background-secondary)',
		itemColorIncluded: 'var(--color-background-disabled)'
	},
	DataTable: {},
	Spin: {
		color: 'var(--color-text-primary)'
	},
	Popover: {
		boxShadow: 'none',
		color: 'var(--color-background-tooltip)',
		textColor: 'var(--color-always-white)'
	}
}
/**
 * @type 明亮主题
 */
export const lightThemeOverrides: GlobalThemeOverrides = {
	Button: {
		primaryColor: 'var(--color-function-brand)',
		fontSizeLarge: '14px',
		heightMedium: '32px',
		heightSmall: '24px',
		borderRadiusLarge: '4px',
		borderRadiusMedium: '4px',
		borderRadiusSmall: '4px'
	},
	Slider: {
		handleSize: '0px',
		railColor: 'var(--color-border-subtle)', // 修改轨道颜色
		railColorHover: 'var(--color-border-subtle)',
		fillColor: 'var(--color-text-primary)', // 修改填充颜色
		fillColorHover: 'var(--color-text-primary)',
		dotColor: 'var(--color-background-primary)',
		dotBorder: '2px solid var(--color-border-subtle)',
		dotBorderActive: '2px solid var(--color-text-primary)'
	},
	Checkbox: {
		checkMarkColor: 'var(--color-text-inverse-primary)',
		colorChecked: 'var(--color-text-primary)',
		colorDisabledChecked: 'var(--color-text-disabled)',
		textColor: 'var(--color-text-primary)',
		border: '2px solid var(--color-text-tertiary)',
		borderChecked: '2px solid var(--color-text-primary)',
		borderFocus: '2px solid var(--color-text-primary)',
		textColorDisabled: 'var(--color-text-disabled)',
		borderDisabled: 'var(--color-text-disabled)',
		borderDisabledChecked: 'var(--color-text-disabled)',
		checkMarkColorDisabled: 'var(--color-text-disabled)',
		checkMarkColorDisabledChecked: '#fff',
		boxShadowFocus: '0',
		labelPadding: '0 4px',
		fontSizeMedium: '12px',
		sizeMedium: '14px'
	},
	Radio: {
		dotColorActive: 'var(--color-bg-1)',
		border: '1px solid ',
		boxShadow: 'inset 0 0 0 1px var(--color-text-primary)',
		boxShadowHover: 'inset 0 0 0 1px var(--color-text-primary)',
		boxShadowFocus: 'inset 0 0 0 1px var(--color-text-primary)',
		borderChecked: '1px solid var(--color-border-1)',
		borderFocus: '1px solid var(--color-border-1)'
	},
	Switch: {
		switchButton: '#ffffff',
		railColor: '#DEDFE0',
		railColorActive: '#0C0D0F',
		buttonBoxShadow:
			'0px 0px 2px 0px rgba(0, 0, 0, 0.20), 0px 2px 11.5px 0px rgba(0, 0, 0, 0.08), -1px 2px 2px 0px rgba(0, 0, 0, 0.10)'
	},
	Tabs: {
		barColor: 'var(--color-text-primary)',
		tabTextColorActiveLine: 'var(--color-text-primary)',
		tabTextColorHoverLine: 'var(--color-text-primary)',
		tabTextColorLine: 'var(--color-text-tertiary)',
		tabPaddingLargeLine: '12px 0',
		tabGapLargeLine: '16px'
	},
	Pagination: {
		buttonBorder: 0,
		buttonBorderHover: 0,
		buttonBorderPressed: 0,
		itemBorder: 0,
		itemBorderHover: 0,
		itemBorderPressed: 0,
		itemBorderActive: 0,
		itemBorderDisabled: 0,
		itemTextColor: 'var(--color-text-primary)',
		itemTextColorHover: 'var(--color-text-primary)',
		itemTextColorPressed: 'var(--color-text-primary)',
		itemTextColorActive: 'var(--color-text-primary)'
	},
	Input: {
		borderHover: 0,
		borderFocus: 0,
		boxShadowFocus: 0
	},
	DatePicker: {
		itemColorActive: 'var(--color-text-primary)',
		itemTextColorCurrent: 'var(--color-text-primary)',
		panelColor: 'var(--color-background-secondary)',
		itemColorIncluded: 'var(--color-background-disabled)'
	},
	DataTable: {
		tdColorHover: 'var(--color-background-secondary)'
	},
	Spin: {
		color: 'var(--color-text-primary)'
	},
	Popover: {
		boxShadow: 'none',
		color: 'var(--color-background-tooltip)',
		textColor: 'var(--color-always-white)'
	}
}
