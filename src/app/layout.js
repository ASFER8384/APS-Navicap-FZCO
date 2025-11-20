"use client";

import "./globals.css";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

// ✅ Create a Material UI theme using Poppins
const theme = createTheme({
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline /> {/* resets and normalizes styling */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
