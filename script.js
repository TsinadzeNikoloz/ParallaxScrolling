window.addEventListener("scroll", () => {
    const scroll = window.scrollY;

    document.querySelector(".layer-1").style.transform = `translateY(${
        scroll * 0.2
    }px)`;
    document.querySelector(".layer-2").style.transform = `translateY(${
        scroll * 0.4
    }px)`;

    document.querySelectorAll(".island").forEach((island, index) => {
        const speed = 0.5 + index * 0.2;
        island.style.transform = `translateY(${scroll * speed}px)`;
    });
});
