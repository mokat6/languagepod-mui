"use client";
import { createTheme } from "@mui/material/styles";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

declare module "@mui/material/styles" {
  interface Experimental_CssVarsThemeOptions {
    colorSchemes?: Record<string, "orc" | "light" | "dark">; // allow any string as key
  }

  interface Palette {
    neutral: Palette["primary"];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions["primary"];
  }
}
declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    neutral: true; // now "neutral" is allowed as a Chip color
  }
}
const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        mode: "light",
        success: { main: "#67c23a" }, // ok
        warning: { main: "#e6a23c" }, // ok
        error: { main: "#f56c6c" }, // ok
        info: { main: "#909399" }, // ok
        primary: {
          main: "#01C7CE", // ok
          contrastText: "#ff",
        },
        secondary: { main: "#f9a812" }, // ok yellow is secondary

        // --------------------------
        background: {
          default: "#ffffff",
          paper: "#f5f5f5",
        },
        text: {
          primary: "#000000",
          secondary: "#555555",
        },

        neutral: {
          main: "#555",
          dark: "#555",
          light: "#bbb",
          contrastText: "#f9f",
        },
      },
    },
    dark: {
      palette: {
        mode: "dark",
        background: {
          default: "#222222", // dark grey
          paper: "#333333",
        },
        text: {
          primary: "#ffffff",
          secondary: "#aaaaaa",
        },
        primary: {
          // main: "#90caf9",
          main: "#41b1b5", // ok TEAL
          contrastText: "#ff",
        },
        secondary: { main: "#f9a812" }, // ok yellow is secondary
        neutral: {
          main: "#555",
          dark: "#bbb",
          light: "#555",
          contrastText: "#fff",
        },
      },
    },
  },

  cssVariables: {
    colorSchemeSelector: "class",
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    h2: {
      fontWeight: 700, // bold
    },
    h3: {
      fontWeight: 700,
    },
  },
  components: {
    MuiAlert: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { severity: "info" },
              style: {
                backgroundColor: "#60a5fa",
              },
            },
          ],
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none", // no all-caps
          borderRadius: 10, // just an example
        },
      },
      variants: [
        // {
        //   props: { variant: "contained" },
        //   style: ({ theme }) => ({
        //     // color: "#fff",
        //     "&:hover": {
        //       backgroundColor: theme.vars.palette.primary.light,
        //     },
        //   }),
        // },
        {
          props: { variant: "outlined" },
          style: {
            color: "#4caf50",
            "&:hover": {
              backgroundColor: "rgba(76, 175, 80, 0.1)",
              borderColor: "#388e3c",
            },
          },
        },
        {
          props: { variant: "text" },
          style: ({ theme }) => ({
            color: theme.vars.palette.text.primary,
            "&:hover": {
              color: theme.vars.palette.primary.main,
              backgroundColor: "transparent",
            },
          }),
        },
      ],
    },
    MuiLink: {
      styleOverrides: {
        root: ({ theme }) => ({
          textDecoration: "none",
          color: "inherit",
          "&:hover": {
            color: theme.vars.palette.primary.main,
          },
          "&:active": {
            color: theme.vars.palette.primary.dark,
          },
        }),
      },
    },
    MuiChip: {
      variants: [
        {
          props: { color: "neutral" },
          style: ({ theme }) => ({
            backgroundColor: theme.vars.palette.neutral.main,
            color: theme.vars.palette.neutral.contrastText,
          }),
        },
      ],
    },
  },
});

export default theme;
