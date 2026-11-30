/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

// import "@/global.css";

import { Platform } from "react-native";

// export const Colors = {
//   light: {
//     text: "#000000",
//     background: "#ffffff",
//     headerBackground: "rgb(242,242,242)",
//     backgroundElement: "#F0F0F3",
//     backgroundSelected: "#E0E1E6",
//     textSecondary: "#60646C",
//   },
//   dark: {
//     text: "#FF69B4",
//     background: "#000000",
//     headerBackground: "rgb(1,1,1)",
//     backgroundElement: "#212225",
//     backgroundSelected: "#2E3135",
//     textSecondary: "#B0B4BA",
//   },
// } as const;
export const Colors = {
  light: {
    text: "#2b1d14",              // espresso, softer than pure black
    textSecondary: "#6b5646",     // muted mocha for descriptions
    background: "#faf5ef",        // warm cream
    headerBackground: "#f1e6d8",  // light latte
    backgroundElement: "#ffffff", // cards
    backgroundSelected: "#ead9c4",
    accent: "#6f4e37",            // your coffee brown (buttons, active tab)
    accentSecondary: "#975f38",   // your caramel
    separator: "#975f38",
    border: "#e3d3bf",
  },
  dark: {
    text: "#f3e8dc",              // milky cream
    textSecondary: "#b9a493",     // soft tan
    background: "#1a120d",        // dark roast
    headerBackground: "#241a13",
    backgroundElement: "#2d211a", // cards
    backgroundSelected: "#3d2e24",
    accent: "#d9b48f",            // light caramel (buttons, active tab)
    accentSecondary: "#c8a27c",
    separator: "#d9b48f",
    border: "#3d2e24",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
