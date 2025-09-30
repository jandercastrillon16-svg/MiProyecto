function initScrollNavMenu(dotnetHelper) {
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            dotnetHelper.invokeMethodAsync('SetShowNav', false);
        } else {
            dotnetHelper.invokeMethodAsync('SetShowNav', true);
        }
        lastScrollY = currentScrollY;
    });
}
