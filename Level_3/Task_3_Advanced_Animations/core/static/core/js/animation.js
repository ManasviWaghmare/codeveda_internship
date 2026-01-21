document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Text Reveal
    const letters = document.querySelectorAll('.hero-title span');
    gsap.to(letters, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.05,
        ease: "power4.out",
        delay: 0.2
    });

    gsap.from(".hero-sub", { opacity: 0, y: 20, duration: 1, delay: 1.5 });

    // 2. Pinning & Scaling
    gsap.to(".growing-box", {
        scrollTrigger: {
            trigger: ".pinned-section",
            start: "top top",
            end: "+=1000",
            scrub: true,
            pin: true
        },
        scale: 3,
        rotation: 360,
        borderRadius: "50%"
    });

    // 3. Horizontal Scroll
    const sections = gsap.utils.toArray(".card");
    let scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal-section",
            pin: true,
            scrub: 1,
            end: "+=3000"
        }
    });

    // 4. Parallax Cards in Horizontal Scroll
    sections.forEach((section) => {
        gsap.from(section, {
            y: 100,
            opacity: 0,
            duration: 2,
            scrollTrigger: {
                trigger: ".horizontal-section",
                start: "top center",
                containerAnimation: scrollTween,
                toggleActions: "play none none reverse"
            }
        });
    });
});
