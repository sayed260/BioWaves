'use client';

import { createTheme } from '@mui/material/styles';
import { components } from './components';
import { darkPalette, lightPalette } from './palette';
import { typography } from './typography';

export const lightTheme = createTheme({
  palette: lightPalette,
  typography,
  components,
  shape: {
    borderRadius: 8,
  },
});

export const darkTheme = createTheme({
  palette: darkPalette,
  typography,
  components,
  shape: {
    borderRadius: 8,
  },
});
