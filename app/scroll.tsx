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
        media.add("(min-height:540px)", () => {
          const reel = scene(
            hero,
            "top top",
            () => `+=${travel(hero, poster)}`,
            0.22,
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
            for (let step = 0; step < 4; step++) {
              const start = ((i - step + 6) % 5) - 2;
              const end = start === -2 ? 2 : start - 1;
              const at = step + 0.035;
              if (start === -2) {
                reel.set(el, pose(end), at);
                continue;
              }
              reel.fromTo(
                el,
                pose(start),
                {
                  ...pose(end),
                  duration: 0.83,
                  ease: "power2.inOut",
                  immediateRender: false,
                },
                at,
              );
            }
          });
          reel
            .to(".bean-a", { yPercent: 290, rotation: 200, duration: 4 }, 0)
            .to(".bean-b", { yPercent: -200, rotation: -220, duration: 4 }, 0)
            .to(".sticker", { rotation: 85, yPercent: -32, duration: 4 }, 0)
            .to(
              ".wave",
              { scaleY: 1.55, transformOrigin: "bottom", duration: 4 },
              0,
            );
          scene(hero, () => `top+=${travel(hero, poster)} top`, "bottom top")
            .to(".intro", { yPercent: -24, scale: 0.94 }, 0)
            .to(".stage", { yPercent: -50 }, 0);
        });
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
          ".visit address",
        ]) {
          const el = document.querySelector(selector)!;
          scene(el.parentElement!, "clamp(top 91%)", "clamp(center 53%)").from(
            el,
            { y: 36, ease: "power2.out" },
          );
        }
        gsap.utils.toArray<HTMLElement>(".pick-frame").forEach((el, i) => {
          scene(el, "top 99%", "center 77%").from(el.querySelector(".swatch"), {
            yPercent: 42,
            rotation: i % 2 ? -20 : 20,
            scale: 0.6,
            ease: "power2.out",
          });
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
            .fromTo(album, { scrollLeft: 0 }, { scrollLeft: distance }, 0)
            .fromTo(".film-line i", { scaleX: 0.1 }, { scaleX: 1 }, 0)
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
            { strokeDashoffset: 0, duration: 0.22 },
            0.25,
          );
        scene(".booth", "top 99%", "center 57%").from(".event-photo", {
          rotation: -16,
          scale: 0.74,
          yPercent: 24,
          ease: "power2.out",
        });
        scene(".postcard", "clamp(top bottom)", "clamp(bottom top)")
          .fromTo(".window img", { yPercent: -6 }, { yPercent: 6 }, 0)
          .fromTo(".postmark", { rotation: -60 }, { rotation: 48 }, 0);
        scene(".trail", "clamp(top 99%)", "clamp(top 62%)").fromTo(
          ".trail path",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0 },
        );
        scene(".checker").fromTo(".checker > div", { x: -32 }, { x: -224 });
        scene(".visit", "clamp(top bottom)", "clamp(center 58%)").from(
          ".receipt",
          { rotation: -11, scale: 0.75, yPercent: 30, ease: "power2.out" },
        );
        gsap.from(".signature > *", {
          yPercent: 110,
          rotation: 14,
          stagger: 0.065,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".signature",
            start: "clamp(top 97%)",
            toggleActions: "play none none reverse",
          },
        });
        return () => media.revert();
      });
      const inView = new IntersectionObserver((entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("running", entry.isIntersecting);
      });
      const loops = document.querySelectorAll(
        ".fan,.wave,.brew,.checker,.postcard",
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
