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
    huise: Palette["primary"];
  }
  interface PaletteOptions {
    huise?: PaletteOptions["primary"];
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

        huise: {
          main: "pink",
          dark: "crimson",
          light: "salmon",
          contrastText: "black",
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
          main: "#90caf9",
          dark: "blue",
        },
        huise: {
          main: "#555",
          dark: "#222",
          light: "#888",
          contrastText: "#f9f",
        },
      },
    },
  },

  cssVariables: {
    colorSchemeSelector: "class",
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    // fontFamily: "var(--font-roboto)",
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
    // MuiAppBar: {
    //   styleOverrides: {
    //     root: {
    //       left: "default",
    //       right: "default",
    //     },
    //   },
    // },
  },
});

export default theme;
