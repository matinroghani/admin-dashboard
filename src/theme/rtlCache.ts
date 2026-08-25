import createCache from "@emotion/cache";
import rtlPlugin from "@mui/stylis-plugin-rtl";

const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [rtlPlugin],
});

export default rtlCache;