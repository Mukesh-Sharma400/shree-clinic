import { Poppins } from "next/font/google";
import type { CSSProperties } from "react";
import { clinic } from "@/lib/clinic";

const poppins = Poppins({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap" });
const { theme } = clinic;

/** The font and colours, for the <html> tag of every page. */
export const look = {
  className: poppins.className,
  style: {
    "--blue": theme.baby_blue,
    "--pale": theme.pale_blue,
    "--soft": theme.soft_blue,
    "--deep": theme.deep_blue,
    "--ink": theme.ink,
    "--red": theme.red,
    "--white": theme.white,
  } as CSSProperties,
};
