import { createTheme, experimental_extendTheme as extendTheme } from '@mui/material/styles';

// Thème Material Design 3 pour SUPRSS
export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: '#6750A4', // Purple MD3
      light: '#E8DEF8',
      dark: '#21005D',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#625B71',
      light: '#E8DEF8', 
      dark: '#1D192B',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#BA1A1A',
      light: '#F9DEDC',
      dark: '#410002',
    },
    warning: {
      main: '#FF9800',
      light: '#FFE0B2',
      dark: '#E65100',
    },
    info: {
      main: '#0288D1',
      light: '#B3E5FC',
      dark: '#01579B',
    },
    success: {
      main: '#2E7D32',
      light: '#C8E6C9',
      dark: '#1B5E20',
    },
    background: {
      default: '#FEF7FF', // Surface
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1C1B1F',
      secondary: '#49454F',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Inter", "system-ui", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 400,
      lineHeight: 1.2,
      letterSpacing: 0,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 400,
      lineHeight: 1.3,
      letterSpacing: 0,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 400,
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 400,
      lineHeight: 1.4,
      letterSpacing: 0,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.5,
      letterSpacing: 0.15,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      letterSpacing: 0.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
      letterSpacing: 0.25,
    },
  },
  shape: {
    borderRadius: 12, // MD3 utilise des coins arrondis
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Boutons complètement arrondis MD3
          textTransform: 'none',
          fontWeight: 500,
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 24,
          paddingRight: 24,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.3)',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)',
          },
        },
        outlined: {
          borderWidth: 1,
        },
      },
      variants: [
        {
          props: { variant: 'elevated' },
          style: {
            boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.3)',
            backgroundColor: '#F4EFF4',
            color: '#6750A4',
            '&:hover': {
              boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.3)',
              backgroundColor: '#E8DEF8',
            },
          },
        },
        {
          props: { variant: 'tonal' },
          style: {
            backgroundColor: '#E8DEF8',
            color: '#21005D',
            '&:hover': {
              backgroundColor: '#D0BCFF',
            },
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
          '&:hover': {
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
          },
        },
      },
      variants: [
        {
          props: { variant: 'elevated' },
          style: {
            boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.12), 0px 1px 2px rgba(0, 0, 0, 0.24)',
          },
        },
        {
          props: { variant: 'filled' },
          style: {
            backgroundColor: '#F4EFF4',
            boxShadow: 'none',
          },
        },
      ],
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4,
            '& fieldset': {
              borderColor: '#79747E',
            },
            '&:hover fieldset': {
              borderColor: '#49454F',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#6750A4',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
        rounded: {
          borderRadius: 12,
        },
        elevation1: {
          boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
        },
        elevation2: {
          boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.12), 0px 1px 2px rgba(0, 0, 0, 0.24)',
        },
        elevation3: {
          boxShadow: '0px 3px 5px rgba(0, 0, 0, 0.12), 0px 1px 3px rgba(0, 0, 0, 0.24)',
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 3px 5px rgba(0, 0, 0, 0.12), 0px 1px 3px rgba(0, 0, 0, 0.24)',
          '&:hover': {
            boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.15), 0px 3px 5px rgba(0, 0, 0, 0.3)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          height: 32,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid',
          borderBottomColor: '#E6E0E9',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          borderRight: '1px solid',
          borderRightColor: '#E6E0E9',
        },
      },
    },
  },
});

// Thème dark Material Design 3
export const darkTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'dark',
    primary: {
      main: '#D0BCFF',
      light: '#4F378B',
      dark: '#CCC2DC',
      contrastText: '#381E72',
    },
    secondary: {
      main: '#CCC2DC',
      light: '#4A4458',
      dark: '#E8DEF8',
      contrastText: '#332D41',
    },
    error: {
      main: '#F2B8B5',
      light: '#601410',
      dark: '#F9DEDC',
    },
    warning: {
      main: '#FFB74D',
      light: '#663C00',
      dark: '#FFE0B2',
    },
    info: {
      main: '#4FC3F7',
      light: '#004A77',
      dark: '#B3E5FC',
    },
    success: {
      main: '#81C784',
      light: '#003A02',
      dark: '#C8E6C9',
    },
    background: {
      default: '#1C1B1F',
      paper: '#2B2930',
    },
    text: {
      primary: '#E6E0E9',
      secondary: '#CAC4D0',
    },
  },
  typography: theme.typography,
  shape: theme.shape,
  components: {
    ...theme.components,
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid',
          borderBottomColor: '#49454F',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          borderRight: '1px solid',
          borderRightColor: '#49454F',
        },
      },
    },
  },
});