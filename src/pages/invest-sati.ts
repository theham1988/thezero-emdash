import page from "../landing/invest-sati.html?raw";
import { landingRoute } from "../landing/serve";
import { INVEST_VARIANTS } from "../landing/variants";

export const GET = landingRoute(page, INVEST_VARIANTS);
