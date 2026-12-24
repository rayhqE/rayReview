"use client";

import { useRouter } from "next/navigation";
import { ArrowDownIcon, ArrowRightIcon } from "@phosphor-icons/react";

import { RippleButtonShader } from "@/components/ui/ripple-button-shader";
import { DASHBOARD_ROUTES } from "@/features/dashboard/lib/routes";

// Long enough to see the ripple start before the page changes.
const NAVIGATE_DELAY_MS = 300;

type SurfaceColors = {
  low: string;
  high: string;
  crest: string;
  haze: string;
};

/** LED-matrix surface for RippleButtonShader, in GLSL. Colors are `r, g, b` from 0 to 1. */
function matrixSurface({ low, high, crest, haze }: SurfaceColors) {
  return `
const float PITCH = 5.;

vec3 surface(vec2 p) {
  vec2 margin = mod(size, PITCH) / 2.;
  vec2 cell = floor((p - margin) / PITCH);
  vec2 led = (cell + .5) * PITCH + margin;
  float dim = mix(1., .22, label(led));

  // At rest the columns stand like a level meter, tallest at the sides.
  float side = pow(abs(led.x / size.x - .5) * 2., 1.5);
  float level = .22 + .5 * side * (.45 + .55 * noise(vec2(cell.x * .45, 3))) + .16 * noise(vec2(cell.x, 7));
  float above = level - 1. + led.y / size.y;
  float lit = smoothstep(-.06, .06, above);
  float peak = lit * (1. - smoothstep(0., .22, above));

  float front = min(ring(led, 7.), 1.);
  float trail = wake(led, 34.) * (.5 + .5 * noise(cell + 9.));
  float glow = min(front + trail * .6, 1.4);

  vec3 tint = mix(vec3(${low}), vec3(${high}), clamp(peak + trail * 1.4, 0., 1.));
  tint = mix(tint, vec3(${crest}), front);
  float radius = min(.85 + .75 * lit + 1.25 * glow, 2.2);
  float bulb = 1. - smoothstep(-.35, .35, distance(p, led) - radius);
  bulb *= step(2.4, edge(led)) * min(.28 + .75 * lit + 1.6 * glow, 1.5);

  vec3 c = mix(vec3(.06, .05, .08), vec3(.028, .018, .045), p.y / size.y);
  c += vec3(${haze}) * (.45 * pow(p.y / size.y, 3.) + .35 * glow * dim);
  return c + tint * bulb * dim;
}
`;
}

const PINK_SURFACE = matrixSurface({
  low: ".44, .2, 1.",
  high: "1., .4, .86",
  crest: "1., .95, 1.",
  haze: ".24, .06, .55",
});

const BLUE_SURFACE = matrixSurface({
  low: ".1, .35, 1.",
  high: ".3, .95, .9",
  crest: ".94, 1., 1.",
  haze: ".04, .22, .5",
});

const BUTTON =
  "group h-[52px] w-full max-w-64 rounded-[14px] border-0 bg-[#0a0710] p-0 text-[15px] font-semibold tracking-tight text-white transition-[scale,translate,filter] duration-200 ease-out hover:brightness-108 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[.97] sm:w-64";

export function HeroButtons() {
  const router = useRouter();

  return (
    <>
      <RippleButtonShader
        type="button"
        shader={PINK_SURFACE}
        onClick={() =>
          setTimeout(
            () => router.push(DASHBOARD_ROUTES.overview),
            NAVIGATE_DELAY_MS,
          )
        }
        className={`${BUTTON} shadow-[inset_0_0_0_1px_#ffffff1f,0_0_0_1px_#05060a,0_12px_24px_-10px_#d946ef99]`}
      >
        <span className="flex items-center gap-2">
          Get started
          <ArrowRightIcon aria-hidden="true" size={16} weight="bold" />
        </span>
      </RippleButtonShader>
      <RippleButtonShader
        type="button"
        shader={BLUE_SURFACE}
        onClick={() =>
          document
            .getElementById("how-it-works")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className={`${BUTTON} shadow-[inset_0_0_0_1px_#ffffff1f,0_0_0_1px_#05060a,0_12px_24px_-10px_#22b8ff99]`}
      >
        <span className="flex items-center gap-2">
          How it works
          <ArrowDownIcon aria-hidden="true" size={16} weight="bold" />
        </span>
      </RippleButtonShader>
    </>
  );
}
