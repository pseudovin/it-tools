import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#6366f1',
    primaryColorHover: '#818cf8',
    primaryColorPressed: '#4f46e5',
    primaryColorSuppl: '#818cf8',
    bodyColor: '#0b1220',
    cardColor: '#172338',
    modalColor: '#172338',
    popoverColor: '#172338',
    tableColor: '#111c30',
    borderColor: 'rgba(148, 163, 184, .18)',
    textColorBase: '#e2e8f0',
    textColor1: '#e2e8f0',
    textColor2: '#a8b6ca',
    textColor3: '#8191a9',
  },
  Menu: { itemHeight: '36px', itemTextColor: '#9caec5', itemTextColorActive: '#e0e7ff', itemColorActive: 'rgba(99,102,241,.16)' },
  Notification: { color: '#172338', textColor: '#e2e8f0' },
  AutoComplete: { peers: { InternalSelectMenu: { height: '500px', color: '#172338' } } },
  Layout: { color: '#0b1220', siderColor: '#101a2b', siderBorderColor: 'rgba(148,163,184,.12)' },
  Card: { color: '#172338', borderColor: 'rgba(148,163,184,.18)', titleTextColor: '#e2e8f0' },
  Table: { tdColor: '#172338', thColor: '#1e2c42', borderColor: 'rgba(148,163,184,.14)' },
};
