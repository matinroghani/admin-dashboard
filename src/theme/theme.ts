import { createTheme } from "@mui/material/styles";

import { palette } from "./palette";
import { typography } from "./typography";
import { shadows } from "./shadows";

const theme = createTheme({
  direction: "rtl",

  palette,

  typography,

  shadows,

});

export default theme;