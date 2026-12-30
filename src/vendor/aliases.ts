// Aliases for the third-party libraries used by the original build.
// Keeping them centralized makes library upgrades a one-file change.
import * as C from "react";
import * as mm from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { createPortal } from "react-dom";
import { Link as Cm } from "react-router-dom";
import wt from "gsap";
import { ScrollTrigger as Te } from "gsap/ScrollTrigger";
import VC from "lenis";

export const g = { jsx, jsxs, Fragment };
export const Ry = (r: any) =>
  r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default")
    ? r.default
    : r;
export const My = () => ({ createPortal });

export { C, mm, wt, Te, VC, Cm };
