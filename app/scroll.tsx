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
          start = "top bottom",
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
        scene(".hero", "top top", "bottom top")
          .to(
            ".intro h1",
            {
              yPercent: -42,
              rotation: -7,
              scale: 0.86,
              transformOrigin: "left center",
            },
            0,
          )
          .to(".center", { yPercent: -45, rotation: 22, scale: 0.82 }, 0)
          .to(".left", { xPercent: -48, yPercent: 20, rotation: -50 }, 0)
          .to(".right", { xPercent: 56, yPercent: -25, rotation: 58 }, 0)
          .to(".bean-a", { rotation: 230, yPercent: 380 }, 0)
          .to(".bean-b", { rotation: -190, yPercent: -400 }, 0)
          .to(".sticker", { yPercent: 150, rotation: 106 }, 0)
          .to(".wave", { scaleY: 2.1, transformOrigin: "bottom" }, 0);
        // Keep the trigger in document flow. Animate only its children, in both directions.
        document.querySelectorAll("h2").forEach((heading, i) => {
          const words = heading.querySelectorAll(
            ":scope > span, :scope > em:not(:has(span)), :scope > em > span",
          );
          scene(heading, "clamp(top 99%)", "clamp(top 58%)", 0.32).fromTo(
            words,
            {
              yPercent: 85,
              opacity: 0.08,
              rotation: i % 2 ? 7 : -7,
              rotationX: -60,
              transformPerspective: 620,
              transformOrigin: "0% 100%",
            },
            {
              yPercent: 0,
              opacity: 1,
              rotation: 0,
              rotationX: 0,
              stagger: 0.24,
              ease: "power2.out",
            },
          );
          if (!heading.closest("footer"))
            scene(
              heading.parentElement!,
              "top 21%",
              () => `+=${heading.offsetHeight + innerHeight * 0.18}`,
              0.2,
            ).to(heading, { yPercent: -37, opacity: 0.22 });
        });
        for (const selector of [
          ".story-head p",
          ".prose p",
          ".visit address",
        ]) {
          const el = document.querySelector(selector)!;
          scene(el.parentElement!, "clamp(top 91%)", "clamp(center 53%)").from(
            el,
            { y: 54, opacity: 0.12, ease: "power2.out" },
          );
        }
        scene(".ribbon").fromTo(
          ".ribbon-scroll",
          { xPercent: -3 },
          { xPercent: -27 },
        );
        scene(".album", "top 99%", "center 51%")
          .from(
            ".print:first-child",
            { xPercent: 95, rotation: 21, yPercent: 30, ease: "power1.out" },
            0,
          )
          .from(
            ".print:last-child",
            { xPercent: -95, rotation: -21, yPercent: 29, ease: "power1.out" },
            0,
          )
          .from(
            ".print:nth-child(2)",
            { rotation: -12, scale: 0.72, yPercent: 18 },
            0,
          );
        scene(".album", "center 35%", "bottom top").to(".rail", {
          yPercent: -17,
          rotation: -4,
          scale: 0.83,
          opacity: 0.26,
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
        scene(".booth", "top bottom", "top 54%").from(".booth .wrap", {
          xPercent: -6,
          ease: "power2.out",
        });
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
      });
      const inView = new IntersectionObserver((entries) => {
        for (const entry of entries)
          entry.target.classList.toggle("running", entry.isIntersecting);
      });
      const loops = document.querySelectorAll(
        ".fan,.wave,.ribbon,.brew,.checker",
      );
      loops.forEach((el) => inView.observe(el));
      const menu = document.querySelector(".groups")!;
      const lists = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            entry.target.classList.toggle("unfold", entry.isIntersecting);
          }
        },
        { threshold: 0 },
      );
      const observeMenu = () => {
        lists.disconnect();
        Array.from(menu.children).forEach((el) => lists.observe(el));
      };
      observeMenu();
      const mutations = new MutationObserver(observeMenu);
      mutations.observe(menu, { childList: true });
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
      resize.observe(document.querySelector("#menu")!);
      cleanup = () => {
        resize.disconnect();
        inView.disconnect();
        lists.disconnect();
        mutations.disconnect();
        loops.forEach((el) => el.classList.remove("running"));
        Array.from(menu.children).forEach((el) =>
          el.classList.remove("unfold"),
        );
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
