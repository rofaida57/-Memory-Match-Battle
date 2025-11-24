 $(document).ready(function() {

    // --- Game State Variables ---
    const gameBoard = $('#game-board');
    const player1ScoreEl = $('#player1-info .player-score');
    const player2ScoreEl = $('#player2-info .player-score');
    const player1InfoEl = $('#player1-info');
    const player2InfoEl = $('#player2-info');
    
    let cards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    let currentPlayer = 1;
    let player1Score = 0;
    let player2Score = 0;
    let canFlip = true; // To prevent flipping more than 2 cards at once

    // Card icons (using emojis for simplicity and cuteness)
    const cardIcons = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
    const gameCards = [...cardIcons, ...cardIcons]; // Duplicate for pairs

    // --- Modal Controls ---
    const rulesModal = $('#rules-modal');
    const gameOverModal = $('#game-over-modal');
    const rulesBtn = $('#rules-btn');
    const closeBtn = $('.close-btn');
    const newGameBtn = $('#new-game-btn');
    const playAgainBtn = $('#play-again-btn');

    rulesBtn.on('click', () => rulesModal.css('display', 'block'));
    closeBtn.on('click', () => rulesModal.css('display', 'none'));
    newGameBtn.on('click', initGame);
    playAgainBtn.on('click', () => {
        gameOverModal.css('display', 'none');
        initGame();
    });

    // Close modal if clicked outside of it
    $(window).on('click', (event) => {
        if ($(event.target).is(rulesModal)) {
            rulesModal.css('display', 'none');
        }
        if ($(event.target).is(gameOverModal)) {
            gameOverModal.css('display', 'none');
        }
    });

    // --- Game Logic Functions ---

    function initGame() {
        // Reset game state
        gameBoard.empty();
        cards = [];
        flippedCards = [];
        matchedPairs = 0;
        currentPlayer = 1;
        player1Score = 0;
        player2Score = 0;
        canFlip = true;

        // Update UI
        player1ScoreEl.text('٠');
        player2ScoreEl.text('٠');
        updateActivePlayer();

        // Shuffle and create cards
        const shuffledCards = shuffleArray(gameCards);
        createCards(shuffledCards);
    }

    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    function createCards(cardData) {
        cardData.forEach((icon, index) => {
            const card = $(`
                <div class="card" data-icon="${icon}" data-index="${index}">
                    <div class="card-face card-front">؟</div>
                    <div class="card-face card-back">${icon}</div>
                </div>
            `);
            card.on('click', handleCardClick);
            gameBoard.append(card);
            cards.push(card);
        });
    }

    function handleCardClick() {
        const clickedCard = $(this);

        // Prevent actions if not allowed or card is already flipped/matched
        if (!canFlip || clickedCard.hasClass('flipped') || clickedCard.hasClass('matched')) {
            return;
        }

        // Flip the card
        clickedCard.addClass('flipped');
        flippedCards.push(clickedCard);

        // Check for a match when two cards are flipped
        if (flippedCards.length === 2) {
            canFlip = false; // Stop further flipping
            checkForMatch();
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;
        const icon1 = card1.data('icon');
        const icon2 = card2.data('icon');

        if (icon1 === icon2) {
            // It's a match!
            setTimeout(() => {
                card1.addClass('matched');
                card2.addClass('matched');
                matchedPairs++;

                // Update score for the current player
                if (currentPlayer === 1) {
                    player1Score++;
                    player1ScoreEl.text(player1Score);
                } else {
                    player2Score++;
                    player2ScoreEl.text(player2Score);
                }
                
                // Reset for the next turn (current player goes again)
                flippedCards = [];
                canFlip = true;

                // Check if the game is over
                if (matchedPairs === cardIcons.length) {
                    endGame();
                }
            }, 600);
        } else {
            // Not a match, flip cards back after a delay
            setTimeout(() => {
                card1.removeClass('flipped');
                card2.removeClass('flipped');
                flippedCards = [];
                canFlip = true;
                
                // Switch player
                currentPlayer = currentPlayer === 1 ? 2 : 1;
                updateActivePlayer();
            }, 1200);
        }
    }

    function updateActivePlayer() {
        if (currentPlayer === 1) {
            player1InfoEl.addClass('active');
            player2InfoEl.removeClass('active');
        } else {
            player2InfoEl.addClass('active');
            player1InfoEl.removeClass('active');
        }
    }

    function endGame() {
        let winnerText;
        if (player1Score > player2Score) {
            winnerText = `🎉 اللاعب ١ فاز! 🎉`;
        } else if (player2Score > player1Score) {
            winnerText = `🎉 اللاعب ٢ فاز! 🎉`;
        } else {
            winnerText = `🤝 تعادل! 🤝`;
        }
        
        $('#winner-text').html(winnerText);
        gameOverModal.css('display', 'block');
    }

    // --- Start the first game on page load ---
    initGame();
});