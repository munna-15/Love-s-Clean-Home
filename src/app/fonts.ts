import { Amatic_SC, DM_Sans } from "next/font/google";
const display = Amatic_SC({ subsets: ["latin"], weight: "700" });
const text = DM_Sans({ subsets: ["latin"] });
export const fonts = { amatic: display.style.fontFamily, dm: text.style.fontFamily };
