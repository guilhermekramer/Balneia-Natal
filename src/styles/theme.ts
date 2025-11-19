export const theme = {
  colors: {
    primary: '#2980b9',
    primaryDark: '#21618c',
    primaryLight: '#5dade2',

    success: '#28a745',
    successLight: '#a8e6cf',
    successBg: '#d4edda',

    danger: '#dc3545',
    dangerLight: '#ffa8a8',
    dangerBg: '#f8d7da',

    warning: '#ffc107',
    warningLight: '#fff3cd',
    warningBg: '#fff3cd',

    textDark: '#2c3e50',
    textMuted: '#7f8c8d',
    textLight: '#6c757d',

    background: '#f8f9fa',
    white: '#ffffff',
    border: '#dee2e6',
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowDark: 'rgba(0, 0, 0, 0.2)',

    // Map colors
    mapTotem: '#e74c3c',
    mapProper: '#27ae60',
    mapImproper: '#e74c3c',
    mapNoData: '#f39c12',
    mapCircle: '#3498db'
  },

  fonts: {
    main: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },

  fontSizes: {
    small: '0.9rem',
    normal: '1rem',
    medium: '1.1rem',
    large: '1.5rem',
    xlarge: '2rem',
    xxlarge: '2.2rem'
  },

  spacing: {
    xs: '5px',
    sm: '10px',
    md: '15px',
    lg: '20px',
    xl: '30px',
    xxl: '40px'
  },

  borderRadius: {
    small: '8px',
    medium: '15px',
    large: '20px',
    round: '50px',
    circle: '50%'
  },

  shadows: {
    small: '0 2px 8px rgba(0, 0, 0, 0.1)',
    medium: '0 4px 16px rgba(0, 0, 0, 0.1)',
    large: '0 8px 32px rgba(0, 0, 0, 0.1)',
    hover: '0 12px 40px rgba(0, 0, 0, 0.15)'
  },

  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #a8e6cf 0%, #56ab2f 100%)',
    danger: 'linear-gradient(135deg, #ffa8a8 0%, #f56a6a 100%)',
    warning: 'linear-gradient(135deg, #fff3cd 0%, #ffc107 100%)',
    blue: 'linear-gradient(135deg, #667eea 0%, #2980b9 100%)'
  },

  transitions: {
    fast: '0.2s ease',
    medium: '0.3s ease',
    slow: '0.5s ease'
  },

  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px'
  },

  zIndex: {
    background: -1,
    base: 0,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070
  }
};

export type Theme = typeof theme;
