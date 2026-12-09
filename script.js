$(".startveil").fadeOut();

const $originals = $(".letter");

// ---- Dragging (originals only) ----
function makeDraggable(letter) {
    let startX = 0, startY = 0;

    letter.addEventListener('mousedown', function (e) {
        startX = e.clientX;
        startY = e.clientY;
        document.addEventListener('mousemove', mouseMove);
        document.addEventListener('mouseup', mouseUp);
    });

    function mouseMove(e) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        startX = e.clientX;
        startY = e.clientY;
        letter.style.left = (letter.offsetLeft + dx) + 'px';
        letter.style.top  = (letter.offsetTop + dy) + 'px';
    }

    function mouseUp() {
        document.removeEventListener('mousemove', mouseMove);
        document.removeEventListener('mouseup', mouseUp);
    }
}

$originals.each(function () {
    makeDraggable(this);
});

// ---- Random positions ----
// Measured at call time, so they still work after the window is resized
function getRandomLeft() {
    return Math.floor(Math.random() * (window.innerWidth - $originals[0].offsetWidth) - 2);
}
function getRandomTop() {
    return Math.floor(Math.random() * (window.innerHeight - $originals[0].offsetHeight) - 2);
}

// Place every letter at the start
$originals.css({ top: getRandomTop, left: getRandomLeft });

// ---- Duplicates ----
const MAX_DUPLICATES = 4;

function setAge(el, age) {
    el.dataset.age = age;                 
    // readable in JS (and visible in the HTML)
    el.style.setProperty("--age", age);   
    // read by the CSS to decide how blurry
}

function duplicateLetters() {
    // 1. Age every existing duplicate; remove any past the limit
    $(".duplicate").each(function () {
        const age = Number(this.dataset.age) + 1;
        if (age > MAX_DUPLICATES) {
            $(this).remove();
        } else {
            setAge(this, age);
        }
    });

    // 2. Clone each original exactly where it sits right now
    $originals.each(function () {
        const copy = $(this).clone().addClass("duplicate").removeClass("active");

        setAge(copy[0], 1);
        copy.insertBefore(this);

    });
}

// ---- Space bar ----
$(document).on("keydown", function (e) {
    if (e.key !== " ") return;
    e.preventDefault();                    
    // stop the page scrolling

    duplicateLetters();                                          
    // 1. leave copies behind
    $originals.css({ top: getRandomTop, left: getRandomLeft });  
    // 2. then move the originals
});

// ---- Key highlighting (matches originals AND duplicates) ----
$(document).on("keydown", function (e) {
    $(`.letter[data-key="${e.key.toLowerCase()}"]`).addClass("active");
});
$(document).on("keyup", function (e) {
    $(`.letter[data-key="${e.key.toLowerCase()}"]`).removeClass("active");
});