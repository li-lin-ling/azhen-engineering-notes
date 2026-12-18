(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const filters = document.querySelector(".filters");
  const cards = [...document.querySelectorAll(".product")];
  const bagTrigger = document.querySelector("[data-bag-open]");
  const bag = document.querySelector("#bag");
  const media = gsap.matchMedia();
  const motionQuery = "(prefers-reduced-motion: no-preference)";
  const motionPreference = window.matchMedia(motionQuery);
  const clearProps = "transform,opacity";

  media.add(motionQuery, () => {
    if (document.querySelector(".hero") && window.scrollY < 96) {
      const intro = gsap.timeline({ defaults: { duration: 0.6, ease: "power2.out" } });
      intro
        .from(".hero-media img", { scale: 1.06, duration: 0.85, clearProps: "transform" }, 0)
        .from(".hero-copy > *", { y: 15, opacity: 0.52, stagger: 0.09, clearProps }, 0.08)
        .from(".hero-photo figcaption", { y: 7, opacity: 0.6, clearProps }, 0.3);
    }

    let catalogTween;
    let bagTween;

    function animateCatalog() {
      catalogTween?.revert();
      if (!motionPreference.matches) return;
      catalogTween = gsap.from(cards.filter((card) => !card.hidden), {
        y: 10,
        opacity: 0.65,
        duration: 0.29,
        stagger: 0.045,
        ease: "power2.out",
        clearProps,
      });
    }

    function animateBag() {
      if (!bag.open) return;
      bagTween?.revert();
      if (!motionPreference.matches) return;
      bagTween = gsap.from(bag, {
        x: 22,
        opacity: 0.86,
        duration: 0.25,
        ease: "power2.out",
        clearProps,
      });
    }

    filters?.addEventListener("catalog:filtered", animateCatalog);
    bagTrigger.addEventListener("click", animateBag);
    return () => {
      filters?.removeEventListener("catalog:filtered", animateCatalog);
      bagTrigger.removeEventListener("click", animateBag);
      catalogTween?.revert();
      bagTween?.revert();
    };
  });
})();
