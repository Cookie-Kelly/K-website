(function () {
    const LOGO_TEXT = "Don't worry, be cookie ;)";
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const textEls = Array.from(document.querySelectorAll('.logo-typewriter-text'));
    const wraps = Array.from(document.querySelectorAll('.logo-typewriter'));

    if (!textEls.length) return;

    function setText(value) {
        textEls.forEach((el) => {
            el.textContent = value;
        });
    }

    function setDone(isDone) {
        wraps.forEach((wrap) => {
            wrap.classList.toggle('done', isDone);
        });
    }

    if (reducedMotion) {
        setText(LOGO_TEXT);
        setDone(true);
        return;
    }

    let index = 0;
    let deleting = false;
    let timer;

    function schedule(fn, delay) {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
    }

    function tick() {
        setDone(false);
        setText(LOGO_TEXT.slice(0, index));

        if (!deleting) {
            if (index >= LOGO_TEXT.length) {
                deleting = true;
                schedule(tick, 2600);
                return;
            }
            index += 1;
            schedule(tick, 72 + Math.random() * 68);
            return;
        }

        if (index <= 0) {
            deleting = false;
            schedule(tick, 700);
            return;
        }

        index -= 1;
        schedule(tick, 40 + Math.random() * 32);
    }

    tick();
})();
