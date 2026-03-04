import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

/** Hook to access the current theme */
export const useTheme = () => useContext(ThemeContext);
