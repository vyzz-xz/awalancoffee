"use client";
import { useEffect } from "react";
import { useAnimation } from "./preference";

export default function ScrollEffects() {
  const enabled = useAnimation();
  useEffect(() => {
    if (!enabled) return;
    let dead = false;
    let cleanup = () => {};
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const scene = (
          trigger: string | Element,
          start: string | (() => string) = "top bottom",
          end: string | (() => string) = "bottom top",
          scrub = 0.38,
        ) =>
          gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger,
              start,
              end,
              scrub,
              invalidateOnRefresh: true,
            },
          });
        const hero = document.querySelector<HTMLElement>(".hero")!;
        const poster = document.querySelector<HTMLElement>(".poster")!;
        const cups = Array.from(
          document.querySelectorAll<HTMLElement>(".cup-slot"),
        );
        const travel = (section: HTMLElement, stage: HTMLElement) =>
          Math.max(1, section.offsetHeight - stage.offsetHeight);
        const media = gsap.matchMedia();
        media.add(
          { tall: "(min-height:540px)", twoColumns: "(max-width:540px)" },
          (context) => {
            if (!context.conditions?.tall) return;
            const columns = context.conditions.twoColumns ? 2 : 3;
            const reel = scene(
              hero,
              "top top",
              () => `+=${travel(hero, poster) * 1.25}`,
              0.17,
            );
            const pose = (n: number) => ({
              x: 0,
              y: 0,
              xPercent: () => n * (innerWidth <= 760 ? 86 : 112),
              yPercent: Math.abs(n) * 16,
              rotation: n * 13,
              scale: 1 - Math.abs(n) * 0.17,
              opacity: Math.abs(n) > 1 ? 0 : 1,
              zIndex: 5 - Math.abs(n) * 2,
            });
            cups.forEach((el, i) => {
              // Wrap only offstage; the five slots are centered on the second drink.
              gsap.set(el, pose(((i + 6) % 5) - 2));
              for (let step = 0; step < 5; step++) {
                const start = ((i - step + 6) % 5) - 2;
                const end = start === -2 ? 2 : start - 1;
                const at = step + 0.025;
                if (start === -2) {
                  reel.set(el, pose(end), at);
                  continue;
                }
                reel.fromTo(
                  el,
                  pose(start),
                  {
                    ...pose(end),
                    duration: 0.95,
                    ease: "sine.inOut",
                    immediateRender: false,
                  },
                  at,
                );
              }
            });
            const notes = gsap.utils.toArray<HTMLElement>("[data-note]");
            for (let step = 0; step < cups.length; step++) {
              reel
                .to(
                  notes[(step + 1) % cups.length],
                  { opacity: 0, y: -5, duration: 0.15 },
                  step + 0.35,
                )
                .fromTo(
                  notes[(step + 2) % cups.length],
                  { opacity: 0, y: 5 },
                  { opacity: 1, y: 0, duration: 0.15, immediateRender: false },
                  step + 0.5,
                );
            }
            reel
              .set(".fan", { opacity: 1 }, 5)
              .to(
                ".intro h1",
                {
                  yPercent: -4,
                  scale: 0.96,
                  duration: 4,
                  transformOrigin: "50% 100%",
                },
                0,
              )
              .to(".bean-a", { yPercent: 290, rotation: 200, duration: 4 }, 0)
              .to(".bean-b", { yPercent: -200, rotation: -220, duration: 4 }, 0)
              .to(".sticker", { rotation: 85, yPercent: -32, duration: 4 }, 0)
              .to(
                ".wave",
                { scaleY: 1.55, transformOrigin: "bottom", duration: 4 },
                0,
              );
            // The last turn happens as the poster leaves, returning the first three drinks to menu order.
            const handoff = scene(
              hero,
              () => `top+=${travel(hero, poster)} top`,
              "bottom top",
              0.17,
            );
            handoff
              .to(".intro", { yPercent: -24, scale: 0.94 }, 0)
              .to(
                ".sticker,.cup-caption,.fan .bean",
                { opacity: 0, duration: 0.18 },
                0,
              )
              .to(".cup-slot img", { opacity: 0, duration: 0.045 }, 0.28)
              .fromTo(
                ".menu h2, .full-menu",
                { opacity: 0 },
                { opacity: 1, duration: 0.09 },
                0.735,
              );
            const fan = document.querySelector<HTMLElement>(".fan")!;
            const stage = document.querySelector<HTMLElement>(".stage")!;
            const menu = document.querySelector<HTMLElement>("#menu")!;
            // Only fly to the first row. A diagonal to row two would cross the prices.
            cups.slice(0, columns).forEach((cup, i) => {
              const side = i - 1;
              const target = menu.querySelector<HTMLElement>(
                `[data-drink="${cup.dataset.flavor}"] .swatch`,
              )!;
              const pour = target.querySelector<HTMLElement>(".pour")!;
              const img = pour.querySelector("img")!;
              // Read the untransformed anchors only on init/refresh, never from the scroll loop.
              const startX = () =>
                poster.clientWidth / 2 +
                (fan.offsetWidth * pose(side).xPercent()) / 100 -
                target.getBoundingClientRect().left -
                target.offsetWidth / 2;
              const startY = () =>
                stage.offsetTop +
                fan.offsetHeight * (0.5 + pose(side).yPercent / 100) -
                poster.offsetHeight -
                (target.getBoundingClientRect().top -
                  menu.getBoundingClientRect().top) -
                target.offsetHeight / 2;
              const scale = () =>
                Math.min(
                  fan.offsetHeight / img.offsetHeight,
                  fan.offsetWidth / img.offsetWidth,
                ) * pose(side).scale;
              handoff
                .fromTo(
                  pour,
                  { opacity: 0 },
                  { opacity: 1, duration: 0.045 },
                  0.28,
                )
                .fromTo(
                  pour,
                  {
                    x: startX,
                    y: startY,
                    scale,
                    rotation: pose(side).rotation - (i % 2 ? 7 : -7),
                  },
                  {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.48,
                    ease: "power1.inOut",
                  },
                  0.3,
                );
            });
            scene(".bean-journey", "top 95%", "bottom 54%", 0.2)
              .from(".bean-journey svg", {
                scale: 0.55,
                rotation: -16,
                y: 13,
                stagger: 0.32,
                ease: "power2.out",
              })
              .from(
                ".drum",
                { svgOrigin: "42 38", rotation: -310, duration: 0.55 },
                0.64,
              )
              .from(
                ".crank",
                { svgOrigin: "37 10", scaleX: -1, duration: 0.48 },
                1.02,
              )
              .fromTo(
                ".drip",
                { y: -4 },
                { y: 5, duration: 0.27, repeat: 1 },
                1.48,
              )
              .from(
                ".cup-steam",
                { strokeDashoffset: 1, autoRound: false, duration: 0.57 },
                1.94,
              );
            scene(".envelope", "top 95%", "center 57%", 0.23).from(
              ".event-photo",
              { rotation: -13, yPercent: 68, scale: 0.9, ease: "power2.out" },
            );
            scene(".loji-map", "clamp(top 97%)", "clamp(bottom 72%)", 0.2)
              .from(".map-line", { strokeDashoffset: 1, autoRound: false }, 0)
              .from(
                ".map-pin",
                { y: -24, opacity: 0, duration: 0.4, ease: "power2.out" },
                0.68,
              );
          },
        );
        // Keep the trigger in document flow. Animate only its children, in both directions.
        document.querySelectorAll("h2").forEach((heading, i) => {
          const words = heading.querySelectorAll(
            ":scope > span, :scope > em:not(:has(span)), :scope > em > span",
          );
          scene(heading, "clamp(top 99%)", "clamp(top 58%)", 0.32).fromTo(
            words,
            {
              yPercent: 85,
              rotation: i % 2 ? 7 : -7,
              rotationX: -60,
              transformPerspective: 620,
              transformOrigin: "0% 100%",
            },
            {
              yPercent: 0,
              rotation: 0,
              rotationX: 0,
              stagger: 0.24,
              ease: "power2.out",
            },
          );
          if (!heading.closest("footer, .story"))
            scene(
              heading.parentElement!,
              "top 21%",
              () => `+=${heading.offsetHeight + innerHeight * 0.18}`,
              0.2,
            ).to(heading, { yPercent: -37 });
        });
        for (const selector of [
          ".story-head p",
          ".roast .prose p",
          ".booth .prose p",
        ]) {
          const el = document.querySelector(selector)!;
          scene(el.parentElement!, "clamp(top 91%)", "clamp(center 53%)").from(
            el,
            { y: 26, ease: "power2.out" },
          );
        }
        gsap.utils.toArray<HTMLElement>(".pick-frame").forEach((el, i) => {
          scene(el, "top 102%", "top 84%", 0.17)
            .from(
              el.querySelectorAll("strong, .pick > span:last-child"),
              { y: 13, stagger: 0.1 },
              0.12,
            )
            .from(
              el.querySelector(".coaster"),
              {
                yPercent: 15,
                rotation: i % 2 ? -20 : 20,
                scale: 0.92,
                ease: "power2.out",
              },
              0,
            )
            .from(
              el.querySelector(".coaster svg"),
              { rotation: i % 2 ? 46 : -46, scale: 1.09, ease: "power2.out" },
              0,
            );
        });
        const story = document.querySelector<HTMLElement>(".story")!;
        const stage = document.querySelector<HTMLElement>(".story-stage")!;
        const album = document.querySelector<HTMLElement>(".album")!;
        scene(story, "top bottom", "top 25%").from(".shutters i", {
          scaleY: 0,
          stagger: { each: 0.09, from: "center" },
          ease: "power2.out",
        });
        media.add("(min-height:655px)", () => {
          const distance = () => album.scrollWidth - album.clientWidth;
          const track = scene(
            story,
            "top top",
            () => `+=${travel(story, stage)}`,
            0.18,
          );
          track
            .fromTo(".story-garden", { xPercent: 3 }, { xPercent: -3 }, 0)
            .fromTo(
              ".jam .thread",
              { strokeDashoffset: 0.84, autoRound: false },
              { autoRound: false, strokeDashoffset: 0, duration: 0.84 },
              0,
            )
            .fromTo(
              ".jam .guitar",
              { rotation: 9, transformOrigin: "38% 65%" },
              { rotation: -6 },
              0,
            )
            .to(".story-head h2", { xPercent: 4 }, 0)
            .fromTo(album, { scrollLeft: 0 }, { scrollLeft: distance }, 0)
            .fromTo(".film-line i", { scaleX: 0.1 }, { scaleX: 1 }, 0)
            .fromTo(".film-pin", { xPercent: 10, x: 0 }, { xPercent: 100 }, 0)
            .fromTo(".film-bean", { rotation: -38 }, { rotation: 216 }, 0)
            .fromTo(
              ".print:nth-child(odd) img",
              { xPercent: 3 },
              { xPercent: -3 },
              0,
            )
            .fromTo(
              ".print:nth-child(even) img",
              { xPercent: -3 },
              { xPercent: 3 },
              0,
            );
          // Align the lift with each print's centre along the same scroll track.
          const prints = gsap.utils.toArray<HTMLElement>(".rail .print");
          prints.forEach((print, i) => {
            const beat = i / (prints.length - 1);
            const half = 0.85 / (prints.length - 1);
            const rest = { scale: 0.93, yPercent: 2, rotation: i % 2 ? 2 : -2 };
            const lifted = { scale: 1, yPercent: -2, rotation: i % 2 ? -3 : 3 };
            if (i > 0)
              track.fromTo(
                print,
                rest,
                { ...lifted, duration: half, ease: "sine.inOut" },
                beat - half,
              );
            if (i < prints.length - 1)
              track.fromTo(
                print,
                lifted,
                {
                  ...rest,
                  immediateRender: i === 0,
                  duration: half,
                  ease: "sine.inOut",
                },
                beat,
              );
          });
          function focus(e: FocusEvent) {
            const target = e.target as HTMLElement;
            if (!target.matches(".print:focus-visible") || !distance()) return;
            const delta =
              target.getBoundingClientRect().left +
              target.offsetWidth / 2 -
              innerWidth / 2;
            const p = gsap.utils.clamp(
              0,
              1,
              (album.scrollLeft + delta) / distance(),
            );
            window.scrollBy({
              top: story.getBoundingClientRect().top + p * travel(story, stage),
              behavior: "instant",
            });
          }
          album.addEventListener("focusin", focus);
          return () => album.removeEventListener("focusin", focus);
        });
        scene(".brew", "top 98%", "bottom top")
          .fromTo(".photo img", { yPercent: -9 }, { yPercent: 9 }, 0)
          .fromTo(
            ".seed-a",
            { yPercent: 130, rotation: 30 },
            { yPercent: -145, rotation: 260 },
            0,
          )
          .fromTo(
            ".seed-b",
            { yPercent: -120, rotation: 105 },
            { yPercent: 125, rotation: -130 },
            0,
          )
          .fromTo(
            ".photo",
            { scale: 0.48, rotation: -24, yPercent: 15 },
            {
              scale: 1,
              rotation: 0,
              yPercent: 0,
              duration: 0.46,
              ease: "power2.out",
            },
            0,
          )
          .to(
            ".photo",
            {
              scale: 0.68,
              rotation: 20,
              yPercent: -15,
              duration: 0.35,
              ease: "power1.in",
            },
            0.65,
          )
          .fromTo(
            ".orbit",
            { scale: 0.36, rotation: -66, opacity: 0 },
            { scale: 1, rotation: -8, opacity: 1, duration: 0.46 },
            0,
          )
          .to(
            ".orbit",
            { scale: 0.55, rotation: 32, opacity: 0, duration: 0.32 },
            0.68,
          )
          .fromTo(
            ".pen",
            { strokeDashoffset: 1 },
            { autoRound: false, strokeDashoffset: 0, duration: 0.22 },
            0.25,
          );

        scene(".booth", "center 65%", "bottom top").to(".event-photo img", {
          scale: 1.08,
          yPercent: -3,
        });
        scene(".trail", "clamp(top 99%)", "clamp(top 62%)").fromTo(
          ".trail path",
          { strokeDashoffset: 1 },
          { autoRound: false, strokeDashoffset: 0 },
        );
        scene(".checker").fromTo(".checker > div", { x: -32 }, { x: -224 });
        scene(".directions", "clamp(top 95%)", "clamp(center 66%)", 0.24).from(
          ".directions address",
          { y: 26, ease: "power2.out" },
        );
        scene(".receipt", "clamp(top 98%)", "clamp(bottom 86%)", 0.22).from(
          ".receipt > h3, .receipt > .now, .receipt dl div, .receipt > p",
          {
            y: 22,
            stagger: 0.14,
            ease: "power2.out",
          },
        );
        // The outer footer keeps its height while the printed sheet slides into place.
        scene("footer", "clamp(top bottom)", "clamp(bottom bottom)", 0.2)
          .from(
            ".footer-paper",
            {
              y: () => Math.min(148, innerHeight * 0.16),
              duration: 0.9,
              ease: "power1.inOut",
            },
            0,
          )
          .from(
            ".footer-stamp",
            {
              yPercent: 34,
              rotation: -40,
              scale: 0.68,
              duration: 0.56,
              ease: "power2.out",
            },
            0.22,
          )
          .from(".base nav, .base .social", { y: 18, ease: "power2.out" }, 0)
          .from(
            ".signature > *",
            {
              yPercent: 98,
              rotation: 5,
              duration: 0.65,
              stagger: 0.07,
              ease: "power3.out",
            },
            0,
          );
        return () => media.revert();
      });
      const inView = new IntersectionObserver((entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("running", entry.isIntersecting);
      });
      const loops = document.querySelectorAll(
        ".fan,.wave,.brew,.checker,.footer-stamp",
      );
      loops.forEach((el) => inView.observe(el));
      const x = gsap.quickTo(".fan-depth", "x", {
          duration: 0.65,
          ease: "power2.out",
        }),
        y = gsap.quickTo(".fan-depth", "y", {
          duration: 0.65,
          ease: "power2.out",
        });
      const poster = document.querySelector<HTMLElement>(".hero")!;
      function follow(e: PointerEvent) {
        if (e.pointerType === "mouse") {
          x((e.clientX / innerWidth - 0.5) * 42);
          y((e.clientY / innerHeight - 0.5) * 30);
        }
      }
      function leave() {
        x(0);
        y(0);
      }
      poster.addEventListener("pointermove", follow);
      poster.addEventListener("pointerleave", leave);
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(document.body);
      cleanup = () => {
        resize.disconnect();
        inView.disconnect();
        loops.forEach((el) => el.classList.remove("running"));
        poster.removeEventListener("pointermove", follow);
        poster.removeEventListener("pointerleave", leave);
        x.tween.kill();
        y.tween.kill();
        gsap.set(".fan-depth", { clearProps: "transform" });
        ctx.revert();
      };
    }
    setup();
    return () => {
      dead = true;
      cleanup();
    };
  }, [enabled]);
  return null;
}
