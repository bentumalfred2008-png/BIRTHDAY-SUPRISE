/* =========================================
   BIRTHDAY WEBSITE
   ONE-PAGE VERSION
========================================= */


/* =========================================
   VARIABLES
========================================= */

const music =
    document.getElementById("birthdayMusic");


let musicStarted = false;


/* =========================================
   START SURPRISE
========================================= */

function startSurprise() {

    startMusic();

    showScreen("question1");

}


/* =========================================
   START MUSIC
========================================= */

function startMusic() {

    if (!music || musicStarted) return;


    music.volume = 0.5;


    music.play()

        .then(() => {

            musicStarted = true;

            console.log(
                "Birthday music started 🎵"
            );

        })

        .catch(error => {

            console.log(
                "Music was blocked:",
                error
            );

        });

}


/* =========================================
   CHANGE SCREEN
========================================= */

function showScreen(screenId) {

    const screens =
        document.querySelectorAll(".screen");


    screens.forEach(screen => {

        screen.classList.remove(
            "active"
        );

    });


    const nextScreen =
        document.getElementById(
            screenId
        );


    if (nextScreen) {

        nextScreen.classList.add(
            "active"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    if (
        screenId === "birthday"
    ) {

        startBirthday();

    }

}


/* =========================================
   ANSWER QUESTION
========================================= */

function answerQuestion(
    number,
    question,
    answer,
    nextScreen
) {

    saveAnswer(
        number,
        question,
        answer
    );


    createHeartBurst();

    createConfetti();


    setTimeout(() => {

        showScreen(nextScreen);

    }, 700);

}


/* =========================================
   SAVE ANSWER
========================================= */

function saveAnswer(
    number,
    question,
    answer
) {

    let answers =
        JSON.parse(
            localStorage.getItem(
                "birthdayAnswers"
            )
        ) || [];


    /* Prevent duplicate answer
       for the same question */

    answers =
        answers.filter(
            item =>
                item.number !== number
        );


    answers.push({

        number: number,

        question: question,

        answer: answer,

        time:
            new Date()
                .toLocaleString()

    });


    answers.sort(
        (a, b) =>
            a.number - b.number
    );


    localStorage.setItem(

        "birthdayAnswers",

        JSON.stringify(answers)

    );

}


/* =========================================
   HEART BURST
========================================= */

function createHeartBurst() {

    const hearts = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💓",
        "✨"
    ];


    for (
        let i = 0;
        i < 18;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            "50%";


        heart.style.top =
            "50%";


        heart.style.zIndex =
            "9999";


        heart.style.fontSize =
            "25px";


        heart.style.pointerEvents =
            "none";


        document.body.appendChild(
            heart
        );


        const x =
            (Math.random() - .5) *
            window.innerWidth;


        const y =
            (Math.random() - .5) *
            window.innerHeight;


        heart.animate(

            [

                {
                    transform:
                        "translate(-50%,-50%) scale(0)",

                    opacity: 1

                },

                {

                    transform:
                        `translate(
                            ${x}px,
                            ${y}px
                        ) scale(1.5)`,

                    opacity: 0

                }

            ],

            {

                duration: 1100,

                easing:
                    "ease-out"

            }

        );


        setTimeout(() => {

            heart.remove();

        }, 1200);

    }

}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const symbols = [
        "🎉",
        "✨",
        "💖",
        "💕"
    ];


    for (
        let i = 0;
        i < 25;
        i++
    ) {

        const item =
            document.createElement(
                "div"
            );


        item.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        item.style.position =
            "fixed";


        item.style.left =
            Math.random() * 100 + "%";


        item.style.top =
            "-30px";


        item.style.fontSize =
            "25px";


        item.style.zIndex =
            "9999";


        item.style.pointerEvents =
            "none";


        document.body.appendChild(
            item
        );


        item.animate(

            [

                {

                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1

                },

                {

                    transform:
                        `translateY(
                            ${window.innerHeight + 100}px
                        )
                        rotate(720deg)`,

                    opacity: 0

                }

            ],

            {

                duration:
                    1500 +
                    Math.random() * 1200,

                easing:
                    "ease-out"

            }

        );


        setTimeout(() => {

            item.remove();

        }, 3000);

    }

}


/* =========================================
   BIRTHDAY MESSAGE
========================================= */

const birthdayMessage = `
Happy Birthday to someone who means so much to me. ❤️

I hope this new chapter of your life brings you happiness,
peace, beautiful memories and countless reasons to smile. ✨

Things may not always be perfect between us,
and even though we may not be as cool as we used to be nowadays,
that does not mean I stopped caring about you.

I still care about you.
I still wish the best for you.
And I genuinely hope you achieve every beautiful dream
in your heart. 💖

May you always have reasons to laugh,
reasons to smile,
and the courage to keep chasing your dreams.

Keep smiling.
Keep dreaming.
Keep shining. ✨

Small girl with a big dream. 💕
`;


function typeBirthdayMessage() {

    const element =
        document.getElementById(
            "typingMessage"
        );


    if (!element) return;


    element.textContent = "";


    let index = 0;


    function type() {

        if (
            index <
            birthdayMessage.length
        ) {

            element.textContent +=
                birthdayMessage.charAt(
                    index
                );


            index++;


            setTimeout(
                type,
                30
            );

        }

    }


    type();

}


/* =========================================
   BIRTHDAY START
========================================= */

function startBirthday() {

    createConfetti();

    createHeartBurst();

    typeBirthdayMessage();

    displayFinalAnswers();

}


/* =========================================
   DISPLAY ANSWERS
========================================= */

function displayFinalAnswers() {

    const container =
        document.getElementById(
            "finalAnswers"
        );


    if (!container) return;


    const answers =
        JSON.parse(
            localStorage.getItem(
                "birthdayAnswers"
            )
        ) || [];


    if (
        answers.length === 0
    ) {

        container.innerHTML = `
            <p>
                No answers yet. ❤️
            </p>
        `;

        return;

    }


    container.innerHTML = "";


    answers.forEach(
        (item, index) => {

            const box =
                document.createElement(
                    "div"
                );


            box.className =
                "answer-box";


            box.innerHTML = `

                <div class="answer-number">

                    Question ${index + 1} 💖

                </div>

                <div class="answer-question">

                    ${escapeHTML(
                        item.question
                    )}

                </div>

                <div class="answer-choice">

                    ${escapeHTML(
                        item.answer
                    )}

                </div>

            `;


            container.appendChild(
                box
            );

        }
    );

}


/* =========================================
   SECRET MESSAGE
========================================= */

function unlockSecret() {

    const input =
        document.getElementById(
            "secretName"
        );


    const message =
        document.getElementById(
            "secretMessage"
        );


    const error =
        document.getElementById(
            "secretError"
        );


    const lock =
        document.getElementById(
            "lockIcon"
        );


    const name =
        input.value
            .trim()
            .toLowerCase();


    if (
        name === "skreamer"
    ) {

        message.classList.remove(
            "hidden"
        );


        lock.textContent =
            "🔓";


        error.textContent =
            "You got it! ❤️";


        error.style.color =
            "#8affb0";


        input.disabled =
            true;


        createConfetti();

        createHeartBurst();


    } else {

        error.textContent =
            "Hmm... that's not the right name 😅❤️";


        error.style.color =
            "#ff9fba";


        input.animate(

            [

                {
                    transform:
                        "translateX(0)"
                },

                {
                    transform:
                        "translateX(-10px)"
                },

                {
                    transform:
                        "translateX(10px)"
                },

                {
                    transform:
                        "translateX(0)"
                }

            ],

            {

                duration: 400

            }

        );

    }

}


/* =========================================
   CLOSE PAGE
========================================= */

function closePage() {

    if (music) {

        music.pause();

    }


    const overlay =
        document.createElement(
            "div"
        );


    overlay.className =
        "goodbye-overlay";


    overlay.innerHTML = `

        <div class="goodbye-content">

            <div class="goodbye-sticker s1">
                💏
            </div>

            <div class="goodbye-sticker s2">
                ❤️
            </div>

            <div class="goodbye-sticker s3">
                💕
            </div>

            <div class="goodbye-sticker s4">
                💋
            </div>

            <div class="goodbye-heart">
                ❤️
            </div>

            <h1>
                Until the next surprise... 💖
            </h1>

            <p>
                Keep smiling, my dearest. 🥰
            </p>

        </div>

    `;


    document.body.appendChild(
        overlay
    );


    requestAnimationFrame(() => {

        overlay.classList.add(
            "show"
        );

    });


    setTimeout(() => {

        overlay.classList.add(
            "fade"
        );

    }, 4000);


    setTimeout(() => {

        document.body.innerHTML =
            "";

    }, 5500);

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}


/* =========================================
   KEYBOARD SUPPORT
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        const input =
            document.getElementById(
                "secretName"
            );


        if (
            event.key === "Enter" &&
            input &&
            document.activeElement === input
        ) {

            unlockSecret();

        }

    }
);