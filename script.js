"use strict";
/* =====================================================
   DOM ELEMENTS
===================================================== */
const casinoScreen = document.getElementById("casinoScreen");

const blackjackScreen = document.getElementById("blackjackScreen");

const blackjackBack = document.getElementById("blackjackBack");

const openCasinoButton = document.getElementById("openCasinoButton");

const openLetterButton = document.getElementById("openLetterButton");

const openBlackjackButton = document.getElementById("openBlackjackButton");

const casinoBack = document.getElementById("casinoBack");

const bookFinalOptions = document.getElementById("bookFinalOptions");

const heartScreen = document.getElementById("heartScreen");

const passwordScreen = document.getElementById("passwordScreen");

const magicHeart = document.getElementById("magicHeart");

const passwordForm = document.getElementById("passwordForm");

const passwordInput = document.getElementById("passwordInput");

const passwordFeedback = document.getElementById("passwordFeedback");

const backToHeart = document.getElementById("backToHeart");

const canvas = document.getElementById("particleCanvas");

const ctx = canvas.getContext("2d");

const envelopeScreen = document.getElementById("envelopeScreen");

const magicEnvelope = document.getElementById("magicEnvelope");

const envelopeContent = document.querySelector(".envelope-content");

const bookContent = document.querySelector(".book-content");

const backToBook = document.getElementById("backToBook");

const bookScreen = document.getElementById("bookScreen");

const bookCover = document.getElementById("bookCover");

const storyTitle = document.getElementById("storyTitle");

const storyText = document.getElementById("storyText");

const storyIcon = document.getElementById("storyIcon");

const chapterLabel = document.getElementById("chapterLabel");

const pageCounter = document.getElementById("pageCounter");

const previousPage = document.getElementById("previousPage");

const nextPage = document.getElementById("nextPage");

const pageDots = document.getElementById("pageDots");

const bookInstruction = document.getElementById("bookInstruction");

const backToPassword = document.getElementById("backToPassword");

const letterScreen = document.getElementById("letterScreen");

const loveLetter = document.getElementById("loveLetter");

const letterEnding = document.getElementById("letterEnding");

const backToEnvelope = document.getElementById("backToEnvelope");

const backgroundMusic = document.getElementById("backgroundMusic");

const musicToggle = document.getElementById("musicToggle");

const goToMagic = document.getElementById("goToMagic");

const blackjackDeal = document.getElementById("blackjackDeal");

const blackjackDealerCards = document.getElementById("blackjackDealerCards");

const blackjackPlayerCards = document.getElementById("blackjackPlayerCards");

const blackjackDealerScore = document.getElementById("blackjackDealerScore");

const blackjackPlayerScore = document.getElementById("blackjackPlayerScore");

const blackjackMessage = document.getElementById("blackjackMessage");

const blackjackHit = document.getElementById("blackjackHit");

const blackjackStand = document.getElementById("blackjackStand");

/* =========================================
   BLACKJACK DECK
========================================= */
const blackjackSuits = ["♠", "♥", "♦", "♣"];

const blackjackRanks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

let blackjackDeck = [];
let blackjackPlayerHand = [];
let blackjackDealerHand = [];

function calculateBlackjackScore(cards) {
let score = 0;
let aces = 0;

cards.forEach(card => {
        if (card.rank === "A") {score += 11; aces++;} 
        else if ( card.rank === "K" ||card.rank === "Q" ||card.rank === "J") {score += 10;}
        else {score += Number(card.rank);}
    });

        while (score > 21 && aces > 0) {score -= 10; aces--;}
        return score;
}

function createBlackjackDeck() {

const deck = [];

// 6 standard decks
for (let deckNumber = 0; deckNumber < 6; deckNumber++) {

        blackjackSuits.forEach(suit => {
        blackjackRanks.forEach(rank => {
        deck.push({ rank: rank, suit: suit });
        });
        });
        }
        return deck;
        }

function shuffleBlackjackDeck(deck) {

    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

}

function drawBlackjackCard() {

    if (blackjackDeck.length === 0) {
        blackjackDeck = createBlackjackDeck();
        shuffleBlackjackDeck(blackjackDeck);
    }
        return blackjackDeck.pop();
}

function displayBlackjackCard(card, hidden = false) {

const element = document.createElement("div");
      element.className = "blackjack-card";

    if (hidden) {
        element.classList.add("hidden-card");
        element.textContent = "✿";

    } else {
        element.textContent = `${card.rank}${card.suit}`;

    if (card.suit === "♥" || card.suit === "♦") {
        element.classList.add("red");
        }
    }
    return element;
}

blackjackDeal.addEventListener("click", () => {

    if (blackjackDeck.length < 20) {
        blackjackDeck = createBlackjackDeck();
        shuffleBlackjackDeck(blackjackDeck);
    }
    blackjackPlayerHand = [];
    blackjackDealerHand = [];

    blackjackDealerCards.innerHTML = "";
    blackjackPlayerCards.innerHTML = "";

    blackjackDealerScore.textContent = "";
    blackjackPlayerScore.textContent = "";

    blackjackHit.disabled = true;
    blackjackStand.disabled = true;


    // Deal the cards in proper Blackjack order
    const playerCard1 = drawBlackjackCard();
    const dealerCard1 = drawBlackjackCard();
    const playerCard2 = drawBlackjackCard();
    const dealerCard2 = drawBlackjackCard();


    blackjackPlayerHand.push(playerCard1);
    blackjackPlayerHand.push(playerCard2);

    blackjackDealerHand.push(dealerCard1);
    blackjackDealerHand.push(dealerCard2);

    // -----------------------------
    // PLAYER CARD 1
    // -----------------------------
    const playerCardElement1 =
        displayBlackjackCard(playerCard1);

        blackjackPlayerCards.appendChild(playerCardElement1);

    setTimeout(() => {
        playerCardElement1.classList.add("dealing");
    }, 50);

    // -----------------------------
    // DEALER CARD 1
    // -----------------------------
    setTimeout(() => {

const dealerCardElement1 =
        displayBlackjackCard(dealerCard1);
        blackjackDealerCards.appendChild(
        dealerCardElement1
        );

        requestAnimationFrame(() => {
        dealerCardElement1.classList.add("dealing");
        });

    }, 500);

    // -----------------------------
    // PLAYER CARD 2
    // -----------------------------
    setTimeout(() => {

const playerCardElement2 =
        displayBlackjackCard(playerCard2);

        blackjackPlayerCards.appendChild(
        playerCardElement2
        );

        requestAnimationFrame(() => {
        playerCardElement2.classList.add("dealing");
        });

    }, 950);

    // -----------------------------
    // DEALER CARD 2
    // -----------------------------
    setTimeout(() => {

const dealerCardElement2 =
        displayBlackjackCard(
            dealerCard2,
            true
            );

            blackjackDealerCards.appendChild(
            dealerCardElement2
        );

        requestAnimationFrame(() => {
            dealerCardElement2.classList.add("dealing");
        });

    }, 1400);

    // -----------------------------
    // SCORE
    // -----------------------------
    setTimeout(() => {

const playerScore =
    calculateBlackjackScore(
        blackjackPlayerHand
            );

        blackjackPlayerScore.textContent =
            `Score: ${playerScore}`;

        blackjackDealerScore.textContent =
            "Score: ?";

        blackjackMessage.textContent =
            "Your move";

        blackjackHit.disabled = false;

        blackjackStand.disabled = false;

    }, 1850);

});

blackjackHit.addEventListener("click", () => {

    if (blackjackPlayerHand.length === 0) {
        return;
    }

const newCard = drawBlackjackCard();

    blackjackPlayerHand.push(newCard);

const cardElement =
    displayBlackjackCard(newCard);
    blackjackPlayerCards.appendChild(cardElement);

    requestAnimationFrame(() => {
    cardElement.classList.add("dealing");
    });

const playerScore =
    calculateBlackjackScore(
    blackjackPlayerHand
    );

    blackjackPlayerScore.textContent =
    `Score: ${playerScore}`;

    // PLAYER BUST
    if (playerScore > 21) {

    blackjackMessage.textContent =
        "BUST! You went over 21.";

    blackjackHit.disabled = true;
    blackjackStand.disabled = true;

    // Reveal dealer's hidden card
const dealerCardElements =
    blackjackDealerCards.children;

    if (dealerCardElements.length >= 2) {

const hiddenCard =
    dealerCardElements[1];
    hiddenCard.classList.remove("hidden-card");
    hiddenCard.textContent =
        `${blackjackDealerHand[1].rank}${blackjackDealerHand[1].suit}`;
        if (blackjackDealerHand[1].suit === "♥" ||blackjackDealerHand[1].suit === "♦") {hiddenCard.classList.add("red");
        }
        }

    // Show dealer score
const dealerScore =
    calculateBlackjackScore(blackjackDealerHand);
    blackjackDealerScore.textContent = `Score: ${dealerScore}`;
    blackjackMessage.textContent = `BUST! Dealer wins.`;
    blackjackDeal.disabled = false;

        return;
    }

    // PLAYER GETS 21
if (playerScore === 21) {
    blackjackMessage.textContent =
        "21! Dealer's turn...";

    // Disable both buttons
    blackjackHit.disabled = true;
    blackjackStand.disabled = true;

    // Reveal dealer's hidden card
    const dealerCardElements =
    blackjackDealerCards.children;

    if (dealerCardElements.length >= 2) {
        const hiddenCard =
        dealerCardElements[1];
        hiddenCard.classList.remove("hidden-card");
        hiddenCard.textContent =
            `${blackjackDealerHand[1].rank}${blackjackDealerHand[1].suit}`;

        if (
            blackjackDealerHand[1].suit === "♥" ||
            blackjackDealerHand[1].suit === "♦"
        ) {
            hiddenCard.classList.add("red");
        }
    }

    // Show dealer score
    const dealerScore =
        calculateBlackjackScore(
        blackjackDealerHand
        );

    blackjackDealerScore.textContent =
        `Score: ${dealerScore}`;

    // Finish the round
    setTimeout(() => {
    finishBlackjackRound();
    }, 800);

    return;
}


    blackjackMessage.textContent =
        "Your move";
});

blackjackStand.addEventListener("click", () => {
    if (blackjackDealerHand.length === 0) {
        return;
    }

    blackjackHit.disabled = true;
    blackjackStand.disabled = true;
    blackjackMessage.textContent = "Dealer's turn...";

    // Reveal the hidden dealer card
    const dealerCardElements =
        blackjackDealerCards.children;

    if (dealerCardElements.length >= 2) {
        const hiddenCard =
            dealerCardElements[1];
        hiddenCard.classList.remove("hidden-card");
        hiddenCard.textContent =
            `${blackjackDealerHand[1].rank}${blackjackDealerHand[1].suit}`;

        if (
            blackjackDealerHand[1].suit === "♥" ||
            blackjackDealerHand[1].suit === "♦"
        ) {
            hiddenCard.classList.add("red");
        }
    }

    // Show the dealer's score
    let dealerScore =
        calculateBlackjackScore(
            blackjackDealerHand
        );

    blackjackDealerScore.textContent =
        `Score: ${dealerScore}`;

    // Dealer plays
    function dealerDraw() {
        dealerScore =
            calculateBlackjackScore(
                blackjackDealerHand
            );

        if (dealerScore < 17) {
            setTimeout(() => {
    const newCard =
            drawBlackjackCard();
                blackjackDealerHand.push(newCard);

    const cardElement =
            displayBlackjackCard(newCard);
                blackjackDealerCards.appendChild(
                    cardElement
                );

                requestAnimationFrame(() => {
                    cardElement.classList.add("dealing");
                });

                dealerScore =
                    calculateBlackjackScore(
                        blackjackDealerHand
                    );

                blackjackDealerScore.textContent =
                    `Score: ${dealerScore}`;
                dealerDraw();

            }, 700);

        } else {

            setTimeout(() => {
                finishBlackjackRound();
            }, 600);

        }
    }

    // Give the reveal a moment before dealer draws
    setTimeout(() => {
        dealerDraw();
    }, 500);

});

function finishBlackjackRound() {

    const playerScore =
        calculateBlackjackScore(
            blackjackPlayerHand
        );

    const dealerScore =
        calculateBlackjackScore(
            blackjackDealerHand
        );

    blackjackPlayerScore.textContent =
        `Score: ${playerScore}`;

    blackjackDealerScore.textContent =
        `Score: ${dealerScore}`;

    if (dealerScore > 21) {
        blackjackMessage.textContent =
            "Dealer busts — YOU WIN!";
    }
    else if (playerScore > dealerScore) {
        blackjackMessage.textContent =
            "You win! 🎉";
    }
    else if (playerScore < dealerScore) {
        blackjackMessage.textContent =
            "Dealer wins.";
    }
    else {

        blackjackMessage.textContent =
            "Push";
    }
    blackjackDeal.disabled = false;
}
    /* =====================================================
   APPLICATION STATE
===================================================== */
const state = {
    currentScreen: "heart",
    isTransitioning: false,
    particles: []
};

    /* =====================================================
   STORY DATA
===================================================== */
const storyPages = [

    {
        chapter: "Chapter 1",
        icon: "🌷",
        title: "MEIER",
        text:
            "At first, just another dealer's name...  Then somehow.. became the reason I stayed a little longer on that platform."
    },

    {
        chapter: "Chapter 2",
        icon: "🃏",
        title: "First Game...",
        text:
            "Funny how losing 500 on my very first game at your table in blackjack would led me to someone worth remembering."
    },

    {
        chapter: "Chapter 3",
        icon: "🌙",
        title: "A Simple Hello",
        text:
            "It wasn't a grand moment. No fireworks. No movie scence.  Just a few simple conversations... that slowly became my favorite part of the day."

    },

    {
        chapter: "Chapter 4",
        icon: "💗",
        title: "Your Smile",
        text:
            "Your smile has a way of making the table feel brighter. Even after a long day, seeing you smile somehow made mine a little better too."
    },

    {
        chapter: "Chapter 5",
        icon: "🎀",
        title: "Hairclip",
        text:
            "One hair clip.. A Blackjack dealer.. And somehow, a nurse. --You had me confused for a second. 😄 Either way, you looked beautiful."
    },

    {
        chapter: "Chapter 6",
        icon: "🎴",
        title: "Red Card",
        text:
            "Those random smiles while you were shuffling the cards."
    },

    {
        chapter: "Chapter 7",
        icon: "🌸",
        title: "The Little Things",
        text:
            "Funny enough... I started remembering your shift schedule, your favorite table, even your breaks too, and the little expressions you made without even trying"
    },

    {
        chapter: "Chapter 8",
        icon: "✍️",
        title: "Signature Line",
        text:
            "''Atakee.....''"
    },

    {
        chapter: "Chapter 9",
        icon: "☕",
        title: "Need Coffee?",
        text:
            "Those days when I thought... 'Someone needs coffee.'"
    },

    {
        chapter: "Chapter 10",
        icon: "🤭",
        title: "Perfectly Imperfect",
        text:
            "The random stutters. The 'Fix cards' moments. A small mistake. A quick laugh. Then back to dealing... You still stayed professional."
    },

    {
        chapter: "Chapter 11",
        icon: "🌟",
        title: "Unexpected",
        text:
            "I thought the craziest thing I'd ever do was stay up late watching your table. Well, turns out it was writing more than 6,000 lines of code to build this. I never expect any of this.. yet somehow, here I am."
    },

    {
        chapter: "Chapter 12",
        icon: "☀️",
        title: "Your Reaction",
        text:
            "I wish I could see your reaction while reading this. Whether you're smiling, laughing, or just saying, 'What is this guy doing?' 😄 I hope you're enjoying it."
    },

    {
        chapter: "Chapter 13",
        icon: "🤍",
        title: "Grateful",
        text:
            "Whether by fate or coincidence, I'm grateful that our paths crossed."
    },

    {
        chapter: "Chapter 14",
        icon: "✨",
        title: "Worth the Journey",
        text:
            "I hope every page has brought a smile to your face."
    },

    {
        chapter: "Chapter 15",
        icon: "💌",
        title: "Something about you",
        text:
            "You have a smile that makes people smile back... I hope you never lose it"
    },

    {
        chapter: "Chapter 16",
        icon: "🫶",
        title: "Keep going",
        text:
            "Don't ever lose that drive you have.  Its one of the things that makes you stand out."
    },

    {
        chapter: "Chapter 17",
        icon: "💫",
        title: "One wish",
        text:
            "I hope life is always kind to you. And I hope everything you're working for finds its way to you."
    },


];

/* =====================================================
   BOOK → ENVELOPE
===================================================== */
function openEnvelopeScreen() {
    if (
        bookState.isAnimating
    ) {

        return;

    }

    bookState.isAnimating =
        true;

    bookContent.classList.add(
        "book-exiting"
    );

    createHeartBurst();

    setTimeout(
        () => {

            showScreen(
                envelopeScreen
            );

            bookContent.classList.remove(
                "book-exiting"
            );

            envelopeContent.classList.add(
                "envelope-entering"
            );

            setTimeout(
                () => {

            envelopeContent.classList.remove(
                "envelope-entering"
                );

                bookState.isAnimating =
                    false;
                },
                1200
            );
        },
        800
    );
}

/* =====================================================
   BOOK STATE
===================================================== */
const bookState = {
    currentPage: 0,
    isOpen: false,
    isAnimating: false
};

function createPageDots() {
    pageDots.innerHTML = "";
    storyPages.forEach(
        (_, index) => {

    const dot = document.createElement("span");
                dot.className = "page-dot";
                dot.setAttribute("aria-hidden", "true");

            if (
                index ===
                bookState.currentPage
            ) {dot.classList.add("active");
            }

            pageDots.appendChild(dot);
        }
    );
}

function renderStoryPage() {

    const page =
        storyPages[bookState.currentPage];

    if (!page) {return;}

    chapterLabel.textContent = page.chapter;
    pageCounter.textContent = `${bookState.currentPage + 1} / ${storyPages.length}`;
    storyIcon.textContent = page.icon;
    storyTitle.textContent = page.title;
    storyText.textContent = page.text;
    previousPage.disabled = bookState.currentPage === 0;
    nextPage.textContent =
    bookState.currentPage ===
    storyPages.length - 1
            ? "💌"
            : "→";
    const isLastPage =
    bookState.currentPage ===
    storyPages.length - 1;
    nextPage.textContent =
    isLastPage
            ? "✓"
            : "→";
nextPage.setAttribute("aria-label", isLastPage
            ? "Finish the book"
            : "Next page"
);
    createPageDots();
}

function openBook() {
    if (
        bookState.isOpen ||
        bookState.isAnimating
    ) {
        return;
    }

    bookState.isAnimating = true;
    bookCover.classList.add("open");
    bookInstruction.textContent = "Turn the pages...";
    setTimeout(
    () => {

    bookState.isOpen = true;
    bookState.isAnimating = false;
    bookFinalOptions.classList.add("visible");
    bookFinalOptions.setAttribute("aria-hidden", "false");
        renderStoryPage();
    },
    700
);
}

function changePage(
    direction
) {

    if (
        !bookState.isOpen ||
        bookState.isAnimating
    ) {

        return;

    }

    const newPage =
        bookState.currentPage +
        direction;

    if (
        newPage < 0 ||
        newPage >= storyPages.length
    ) {

        return;

    }

    bookState.isAnimating =
        true;

    storyBodyTransition(
        () => {

            bookState.currentPage =
                newPage;

            renderStoryPage();

        }
    );

}

function storyBodyTransition(
    callback
) {

    const storyBody =
        document.querySelector(
            ".story-body"
        );

    storyBody.classList.add(
        "page-changing"
    );

    setTimeout(
        () => {

            callback();

            storyBody.classList.remove(
                "page-changing"
            );

            storyBody.classList.add(
                "page-enter"
            );

            setTimeout(
                () => {

                    storyBody.classList.remove(
                        "page-enter"
                    );

                    bookState.isAnimating =
                        false;

                },

                350
            );

        },

        250
    );

}

/* =====================================================
   STORYBOOK EVENTS
===================================================== */

/* Open book */

bookCover.addEventListener("click",openBook);

/* Next */

nextPage.addEventListener("click",() => {if (bookState.currentPage ===storyPages.length - 1) {return;}changePage(1);});

/* Previous */

previousPage.addEventListener("click",() => {changePage(-1);});

/* Back to password */

backToPassword.addEventListener("click",() => {bookState.currentPage =0;

    bookState.isOpen =false;
    bookCover.classList.remove("open");
    bookFinalOptions.classList.remove("visible");
    bookFinalOptions.setAttribute("aria-hidden","true");
    bookInstruction.textContent ="Tap the book to begin";
    
        showScreen(
            passwordScreen
        );

        state.currentScreen =
            "password";

        passwordInput.focus();

    }
);

/* =====================================================
   FINAL BOOK OPTIONS
===================================================== */

openLetterButton.addEventListener("click", () => {openEnvelopeScreen();}
);

openCasinoButton.addEventListener("click", () => { showCasinoScreen();}
);

openBlackjackButton.addEventListener("click", () => {
    showScreen(blackjackScreen);
    state.currentScreen = "blackjack";
});

blackjackBack.addEventListener("click", () => {
    showScreen(bookScreen);
    state.currentScreen = "book";
});

casinoBack.addEventListener("click",() => {showScreen(bookScreen);state.currentScreen ="book"; casinoScreen.classList.remove("casino-active");}
);

/* =====================================================
   CONFIGURATION
===================================================== */

const CONFIG = {

    // Change this later to whatever password you want.
    password: "Kabisado",

    // Time before moving from heart to password.
    heartTransitionDuration: 900

};

/* =====================================================
   CANVAS SETUP
===================================================== */

let canvasWidth = 0;
let canvasHeight = 0;
let devicePixelRatio = 1;

function resizeCanvas() {

    devicePixelRatio =
        Math.min(
            window.devicePixelRatio || 1,
            2
        );

    canvasWidth =
        window.innerWidth;

    canvasHeight =
        window.innerHeight;

    canvas.width =
        Math.floor(
            canvasWidth *
            devicePixelRatio
        );

    canvas.height =
        Math.floor(
            canvasHeight *
            devicePixelRatio
        );

    canvas.style.width =
        `${canvasWidth}px`;

    canvas.style.height =
        `${canvasHeight}px`;

    ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
    );

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

/* =====================================================
   PARTICLE CLASS
===================================================== */

class Particle {

    constructor(
        x,
        y,
        velocityX,
        velocityY
    ) {

        this.x = x;

        this.y = y;

        this.velocityX =
            velocityX;

        this.velocityY =
            velocityY;

        this.life = 1;

        this.size =
            Math.random() * 3 + 1;

        this.gravity =
            0.025;

    }

    update() {

        this.x +=
            this.velocityX;

        this.y +=
            this.velocityY;

        this.velocityY +=
            this.gravity;

        this.velocityX *=
            0.985;

        this.velocityY *=
            0.985;

        this.life -=
            0.018;

    }

    draw() {

        if (this.life <= 0) {
            return;
        }

        ctx.save();

        ctx.globalAlpha =
            this.life;

        ctx.fillStyle =
            "#ff8ac6";

        ctx.shadowBlur =
            12;

        ctx.shadowColor =
            "#ff5ca8";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();

    }

}

/* =====================================================
   PARTICLE ANIMATION LOOP
===================================================== */

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    for (
        let i =
            state.particles.length - 1;

        i >= 0;

        i--
    ) {

        const particle =
            state.particles[i];

        particle.update();

        particle.draw();

        if (
            particle.life <= 0
        ) {

            state.particles.splice(
                i,
                1
            );

        }

    }

    requestAnimationFrame(
        animateParticles
    );

}

animateParticles();

/* =====================================================
   HEART PARTICLE BURST
===================================================== */

function createHeartBurst() {

    const rect =
        magicHeart.getBoundingClientRect();

    const centerX =
        rect.left +
        rect.width / 2;

    const centerY =
        rect.top +
        rect.height / 2;

    const particleCount =
        window.innerWidth < 400
            ? 55
            : 75;

    for (
        let i = 0;

        i < particleCount;

        i++
    ) {

        const angle =
            Math.random() *
            Math.PI *
            2;

        const speed =
            Math.random() *
            5 +
            2;

        state.particles.push(

            new Particle(

                centerX,

                centerY,

                Math.cos(angle) *
                    speed,

                Math.sin(angle) *
                    speed

            )

        );

    }

}

/* =====================================================
   SCREEN TRANSITION
===================================================== */

function showScreen(screen) {

    document
        .querySelectorAll(
            ".screen"
        )
        .forEach(
            (item) => {

                item.classList.remove(
                    "active"
                );

                item.setAttribute(
                    "aria-hidden",
                    "true"
                );

            }
        );

    screen.classList.add(
        "active"
    );

    screen.setAttribute(
        "aria-hidden",
        "false"
    );

}

function showBlackjackScreen() {
    showScreen(blackjackScreen);
    state.currentScreen = "blackjack";
}

/* =====================================================
   CASINO ANIMATION
===================================================== */

let casinoAnimationTimer = null;

function showCasinoScreen() {

    if (bookState.isAnimating) {
        return;
    }

    showScreen(casinoScreen);

    state.currentScreen =
        "casino";

    casinoScreen.classList.remove(
        "casino-active"
    );

    void casinoScreen.offsetWidth;

    casinoScreen.classList.add(
        "casino-active"
    );

    startCasinoAnimation();

}

function startCasinoAnimation() {

    if (casinoAnimationTimer) {
        clearTimeout(
            casinoAnimationTimer
        );
    }

    casinoAnimationTimer =
        setTimeout(
            () => {

                casinoScreen.classList.remove(
                    "casino-active"
                );

                void casinoScreen.offsetWidth;

                casinoScreen.classList.add(
                    "casino-active"
                );

                startCasinoAnimation();

            },
            22000
        );

}

/* =====================================================
   HEART → PASSWORD
===================================================== */

function activateHeart() {

    startBackgroundMusic();

    if (
        state.isTransitioning
    ) {

        return;

    }

    state.isTransitioning =
        true;

    magicHeart.disabled =
        true;

    magicHeart.classList.add(
        "activating"
    );

    createHeartBurst();

    setTimeout(
        () => {

            showScreen(
                passwordScreen
            );

            passwordInput.focus();

            state.currentScreen =
                "password";

            state.isTransitioning =
                false;

            magicHeart.disabled =
                false;

        },

        CONFIG.heartTransitionDuration

    );

}

magicHeart.addEventListener(
    "click",
    activateHeart
);

/* =====================================================
   PASSWORD SUBMISSION
===================================================== */

function handlePasswordSubmit(
    event
) {

    event.preventDefault();

    const enteredPassword =
        passwordInput.value
            .trim()
            .toLowerCase();

    passwordFeedback
        .classList
        .remove(
            "error"
        );

    if (
    enteredPassword ===
    CONFIG.password.toLowerCase()
) {

    passwordFeedback.textContent =
        "✨ The magic has begun...";

    setTimeout(
        () => {

            showScreen(
                bookScreen
            );

            state.currentScreen =
                "book";

            passwordFeedback.textContent =
                "";

            passwordInput.value =
                "";

            bookState.currentPage =
                0;

            bookState.isOpen =
                false;

            bookCover.classList.remove(
                "open"
            );

            bookInstruction.textContent =
                "Open the book....";

        },

        800
    );

    return;

}

    passwordFeedback.textContent =
        "Hmm... that's not the magic word. 💗";

    passwordFeedback
        .classList
        .add(
            "error"
        );

    passwordInput
        .classList
        .remove(
            "shake"
        );

    // Restart CSS animation.
    void passwordInput.offsetWidth;

    passwordInput
        .classList
        .add(
            "shake"
        );

    passwordInput.select();

}

passwordForm.addEventListener(
    "submit",
    handlePasswordSubmit
);

/* =====================================================
   BACK TO HEART
===================================================== */

function returnToHeart() {

    if (
        state.isTransitioning
    ) {

        return;

    }

    passwordInput.value =
        "";

    passwordFeedback.textContent =
        "";

    passwordFeedback
        .classList
        .remove(
            "error"
        );

    showScreen(
        heartScreen
    );

    state.currentScreen =
        "heart";

    magicHeart
        .classList
        .remove(
            "activating"
        );

}

backToHeart.addEventListener(
    "click",
    returnToHeart
);

/* =====================================================
   KEYBOARD SUPPORT
===================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key ===
            "Escape"
        ) {

            if (
                state.currentScreen ===
                "password"
            ) {

                returnToHeart();

            }

        }

    }
);

/* =====================================================
   OPEN MAGIC ENVELOPE → SHOW LETTER
===================================================== */

function openMagicEnvelope() {

    if (
        magicEnvelope.classList.contains(
            "opening"
        )
    ) {
        return;
    }

    /*
     * Start envelope animation
     */

    magicEnvelope.classList.add(
        "opening"
    );

    magicEnvelope.classList.add(
        "open"
    );

    /*
     * Magical heart burst
     */

    if (
        typeof createHeartBurst ===
        "function"
    ) {

        createHeartBurst();

    }

    /*
     * Wait for envelope animation
     */

    setTimeout(
        () => {

            /*
             * Switch immediately
             * to letter screen
             */

            showScreen(
                letterScreen
            );

            state.currentScreen =
                "letter";

            /*
             * Reset letter state
             */

            loveLetter.classList.remove(
                "visible"
            );

            letterEnding.classList.remove(
                "visible"
            );

            /*
             * Small delay before
             * letter entrance
             */

            setTimeout(
                () => {

                    loveLetter.classList.add(
                        "visible"
                    );

                },

                50
            );

            /*
             * Show ending after
             * letter entrance
             */

            setTimeout(
                () => {

                    letterEnding.classList.add(
                        "visible"
                    );

                },

                1800
            );

        },

        1000
    );

}

magicEnvelope.addEventListener(
    "click",
    openMagicEnvelope
);

/* =====================================================
   LETTER → ENVELOPE
===================================================== */

backToEnvelope.addEventListener(
    "click",
    () => {

        loveLetter.classList.remove(
            "visible"
        );

        letterEnding.classList.remove(
            "visible"
        );

        magicEnvelope.classList.remove(
            "opening"
        );

        magicEnvelope.classList.remove(
            "open"
        );

        showScreen(
            envelopeScreen
        );

        state.currentScreen =
            "envelope";
    }
);

/* =====================================================
   ENVELOPE → BOOK
===================================================== */

backToBook.addEventListener(
    "click",
    () => {

        magicEnvelope.classList.remove(
            "opening"
        );

        magicEnvelope.classList.remove(
            "open"
        );

        envelopeContent.classList.remove(
            "envelope-entering"
        );

        showScreen(
            bookScreen
        );

        state.currentScreen =
            "book";

        bookState.isAnimating =
            false;
    }
);

/* =====================================================
   START BACKGROUND MUSIC
===================================================== */

function startBackgroundMusic() {

    if (!backgroundMusic) {
        return;
    }

    backgroundMusic.volume = 0.35;

    backgroundMusic.play()
        .then(() => {

            console.log(
                "Background music started"
            );

        })
        .catch((error) => {

            console.log(
                "Music playback blocked:",
                error
            );

        });

    /*
     * Show the music button immediately
     * after the heart is tapped.
     */

    if (musicToggle) {

        musicToggle.classList.add(
            "visible"
        );

    }

}

/* =====================================================
   MUSIC TOGGLE
===================================================== */

function toggleMusic() {

    if (
        !backgroundMusic
    ) {

        return;
    }

    if (
        backgroundMusic.muted
    ) {

        /*
         * UNMUTE
         */

        backgroundMusic.muted =
            false;

        musicToggle.textContent =
            "🔊";

        musicToggle.setAttribute(
            "aria-label",
            "Mute background music"
        );

        musicToggle.setAttribute(
            "aria-pressed",
            "false"
        );

        musicToggle.classList.remove(
            "muted"
        );

    }

    else {

        /*
         * MUTE
         */

        backgroundMusic.muted =
            true;

        musicToggle.textContent =
            "🔇";

        musicToggle.setAttribute(
            "aria-label",
            "Unmute background music"
        );

        musicToggle.setAttribute(
            "aria-pressed",
            "true"
        );

        musicToggle.classList.add(
            "muted"
        );

    }

}

/* =====================================================
   MUSIC BUTTON EVENT
===================================================== */

musicToggle.addEventListener(
    "click",
    toggleMusic
);