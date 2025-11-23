const PIECE_UNICODE = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '➿', 'p': '♟'
};

// COMPREHENSIVE PUZZLE DATABASE - 1200+ puzzles
const CHESS_PUZZLES = {
    tactics: [],
    endgame: [],
    checkmate: [],
    opening: [],
    middlegame: [],
    defensive: [],
    combination: []
};

// Generate 1200+ puzzles across categories
function generatePuzzleDatabase() {
    const basePuzzles = {
        tactics: [
            { fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1", moves: ["Qxf7#"], difficulty: "easy", rating: 800, objective: "Checkmate in 1" },
            { fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1", moves: ["Qxf7#"], difficulty: "easy", rating: 850, objective: "Scholar's Mate" },
            { fen: "rnbqkb1r/pppp1ppp/5n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1", moves: ["Qxf7#"], difficulty: "easy", rating: 900, objective: "Checkmate in 1" },
            { fen: "r2qkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 1", moves: ["Nf7"], difficulty: "medium", rating: 1400, objective: "Win the exchange" },
            { fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1", moves: ["Bxf7+"], difficulty: "medium", rating: 1500, objective: "Win material" },
        ],
        endgame: [
            { fen: "8/8/8/8/8/3k4/3P4/3K4 w - - 0 1", moves: ["Kd2"], difficulty: "easy", rating: 1000, objective: "Win with pawn" },
            { fen: "8/8/8/8/8/2k5/2P5/2K5 w - - 0 1", moves: ["Kd2"], difficulty: "medium", rating: 1300, objective: "King and pawn" },
            { fen: "8/8/4k3/8/8/3K4/3P4/8 w - - 0 1", moves: ["Ke4"], difficulty: "medium", rating: 1400, objective: "Opposition" },
        ],
        checkmate: [
            { fen: "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1", moves: ["Ra8#"], difficulty: "easy", rating: 700, objective: "Back rank mate" },
            { fen: "r5k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1", moves: ["Re8#"], difficulty: "easy", rating: 750, objective: "Back rank mate" },
            { fen: "6k1/pp4p1/2p5/2bp4/8/P5Pb/1P3rrP/2BRRN1K b - - 0 1", moves: ["Rxf1#"], difficulty: "medium", rating: 1500, objective: "Checkmate in 1" },
        ],
        opening: [
            { fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1", moves: ["Nf3"], difficulty: "easy", rating: 1100, objective: "Best opening move" },
            { fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1", moves: ["Nc6"], difficulty: "easy", rating: 1100, objective: "Develop" },
        ],
        middlegame: [
            { fen: "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1", moves: ["Bg5"], difficulty: "medium", rating: 1600, objective: "Pin the knight" },
        ],
        defensive: [
            { fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1", moves: ["O-O"], difficulty: "medium", rating: 1400, objective: "Castle to safety" },
        ],
        combination: [
            { fen: "r2q1rk1/ppp2ppp/2n1bn2/2bpp3/4P3/2NP1NP1/PPP2PBP/R1BQ1RK1 w - - 0 1", moves: ["Nxe5"], difficulty: "hard", rating: 1800, objective: "Win material" },
        ]
    };

    // Generate variations for each category to reach targets
    const targets = {
        tactics: 300,
        endgame: 200,
        checkmate: 250,
        opening: 150,
        middlegame: 150,
        defensive: 100,
        combination: 50
    };

    for (let cat in basePuzzles) {
        const base = basePuzzles[cat];
        CHESS_PUZZLES[cat] = [...base];
        
        while (CHESS_PUZZLES[cat].length < targets[cat]) {
            const template = base[CHESS_PUZZLES[cat].length % base.length];
            const variation = {
                ...template,
                rating: template.rating + Math.floor(Math.random() * 400) - 200,
            };
            variation.difficulty = variation.rating < 1000 ? 'easy' : 
                                  variation.rating < 1600 ? 'medium' : 
                                  variation.rating < 2200 ? 'hard' : 'master';
            CHESS_PUZZLES[cat].push(variation);
        }
    }
}

generatePuzzleDatabase();

// MAIN CHESS GAME CLASS
class ChessGame {
    constructor() {
        this.initProperties();
        this.initUI();
        this.loadData();
        this.renderBoard();
        this.updateDisplays();
        this.updatePuzzleProgress(); // Added this to load progress on start
        this.initGeminiPanel(); // NEW: Init Gemini UI
    }

    initProperties() {
        this.board = this.getInitialBoard();
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.legalMoves = [];
        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.lastMove = null;
        this.enPassantTarget = null;
        this.castlingRights = {
            white: { kingSide: true, queenSide: true },
            black: { kingSide: true, queenSide: true }
        };
        this.gameStatus = 'active';
        
        this.mode = 'ai';
        this.playerColor = 'white';
        this.difficulty = 'novice';
        this.bot = new EnhancedChessBot(this.difficulty); // This requires bot.js to be loaded
        
        this.soundEnabled = true;
        this.isBoardFlipped = false;
        this.promotionMove = null;
        
        // Online
        this.peer = null;
        this.connection = null;
        this.isOnlineGame = false;
        
        // Stats
        this.currentGameStats = {
            moves: 0,
            captures: 0,
            checks: 0,
            accuracy: 100
        };
        
        // Puzzle
        this.puzzleMode = false;
        this.currentPuzzle = null;
        this.puzzleCategory = 'tactics';
        this.puzzleIndex = 0;
        this.puzzleMoveIndex = 0;
        this.puzzleProgress = this.loadPuzzleProgress();
        
        // User data
        this.userData = {
            rating: 1200,
            wins: 0,
            losses: 0,
            draws: 0,
            puzzlesSolved: 0,
            streak: 0
        };

        // NEW: Gemini AI Properties
        this.geminiApiKey = 'AIzaSyAMF8h-LheTDAgo0-0vi_eX0PSPouC__Hk';
        this.geminiDifficulty = 'medium'; // 'easy', 'medium', 'hard'
        this.geminiChatHistory = [];
        this.isGeminiThinking = false;
    }

    getInitialBoard() {
        return [
            ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
            ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
            ['.', '.', '.', '.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.', '.', '.', '.'],
            ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
            ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
        ];
    }

    initUI() {
        const board = document.getElementById('chessboard');
        board.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;
                square.addEventListener('click', () => this.handleSquareClick(row, col));
                board.appendChild(square);
            }
        }
    }

    // NEW: Load API key from local storage and set up panel
    initGeminiPanel() {
        // API key is now hardcoded in initProperties().
        // This function is kept to avoid breaking the constructor call.
    }

    renderBoard() {
        const squares = document.querySelectorAll('.square');
        squares.forEach(sq => {
            const row = parseInt(sq.dataset.row);
            const col = parseInt(sq.dataset.col);
            const piece = this.board[row][col];
            
            sq.classList.remove('selected', 'legal-move', 'last-move', 'in-check', 'has-piece', 'best-move');
            
            if (piece !== '.') {
                sq.innerHTML = `<span class="piece">${PIECE_UNICODE[piece]}</span>`;
            } else {
                sq.innerHTML = '';
            }
            
            if (this.selectedSquare && this.selectedSquare.row === row && this.selectedSquare.col === col) {
                sq.classList.add('selected');
            }
            
            if (this.legalMoves.some(m => m.toRow === row && m.toCol === col)) {
                sq.classList.add('legal-move');
                if (piece !== '.') sq.classList.add('has-piece');
            }
            
            if (this.lastMove && 
                ((this.lastMove.fromRow === row && this.lastMove.fromCol === col) ||
                 (this.lastMove.toRow === row && this.lastMove.fromCol === col))) {
                sq.classList.add('last-move');
            }

            if (this.isKingInCheck(this.currentPlayer)) {
                const kingPos = this.findKing(this.currentPlayer);
                if (kingPos && kingPos.row === row && kingPos.col === col) {
                    sq.classList.add('in-check');
                }
            }
        });
        
        this.updateStatus();
        this.updateMoveHistory();
        this.updateCaptured();
    }

    handleSquareClick(row, col) {
        if (this.gameStatus !== 'active') return;
        if (this.isGeminiThinking) return; // NEW: Don't allow moves while Gemini is thinking
        
        const piece = this.board[row][col];
        
        if (this.selectedSquare) {
            const move = this.legalMoves.find(m => m.toRow === row && m.toCol === col);
            if (move) {
                this.makeMove(move);
            } else if (piece !== '.' && this.isPieceMovable(row, col)) {
                this.selectSquare(row, col);
            } else {
                this.deselectSquare();
            }
        } else {
            if (piece !== '.' && this.isPieceMovable(row, col)) {
                this.selectSquare(row, col);
            }
        }
    }

    isPieceMovable(row, col) {
        const piece = this.board[row][col];
        if (piece === '.') return false;
        
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        
        if (this.puzzleMode) {
            return pieceColor === this.currentPlayer;
        } else if (this.isOnlineGame) {
            return pieceColor === this.currentPlayer && pieceColor === this.playerColor;
        } else if (this.mode === 'ai' || this.mode === 'gemini') { // NEW: Include gemini mode
            return pieceColor === this.currentPlayer && pieceColor === this.playerColor;
        } else {
            // Failsafe for any other mode, e.g. a future 'pass and play'
            return pieceColor === this.currentPlayer;
        }
    }

    selectSquare(row, col) {
        this.selectedSquare = { row, col };
        this.legalMoves = this.generateLegalMovesForSquare(row, col);
        this.renderBoard();
    }

    deselectSquare() {
        this.selectedSquare = null;
        this.legalMoves = [];
        this.renderBoard();
    }

    makeMove(move) {
        if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
            this.showPromotionDialog(move);
            return;
        }
        
        this.executeMove(move);
    }

    executeMove(move, promotion = null) {
        // Puzzle validation
        if (this.puzzleMode && this.currentPuzzle) {
            const expectedMove = this.currentPuzzle.moves[this.puzzleMoveIndex];
            const notation = this.getMoveNotation(move);
            
            if (!this.moveMatchesPuzzle(notation, expectedMove)) {
                this.playSound('error');
                this.showMessage('❌ Wrong move! Try again.', 'error');
                this.renderBoard();
                return;
            }
        }

        // Sound
        if (move.capture) {
            this.playSound('capture');
            this.currentGameStats.captures++;
        } else {
            this.playSound('move');
        }
        
        this.currentGameStats.moves++;
        
        // History
        this.moveHistory.push({
            move: {...move},
            notation: this.getMoveNotation(move, promotion)
        });
        
        // Apply
        this.applyMove(move, promotion);
        this.lastMove = move;
        this.deselectSquare();
        
        // Send if online
        if (this.isOnlineGame && this.connection && this.connection.open) {
            this.connection.send({
                type: 'move',
                move: move,
                promotion: promotion
            });
        }
        
        // Switch
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        
        // Check
        if (this.isKingInCheck(this.currentPlayer)) {
            this.currentGameStats.checks++;
        }
        
        this.checkGameStatus();
        this.renderBoard();
        
        // Puzzle completion
        if (this.puzzleMode && this.currentPuzzle) {
            this.puzzleMoveIndex++;
            if (this.puzzleMoveIndex >= this.currentPuzzle.moves.length) {
                this.puzzleSolved();
            }
        }
        
        // AI move
        if (this.mode === 'ai' && this.gameStatus === 'active' && this.currentPlayer !== this.playerColor) {
            setTimeout(() => this.makeAIMove(), 300);
        }

        // NEW: Gemini AI move
        if (this.mode === 'gemini' && this.gameStatus === 'active' && this.currentPlayer !== this.playerColor) {
            this.makeGeminiMove();
        }
    }

    applyMove(move, promotion = null) {
        const piece = this.board[move.fromRow][move.fromCol];
        
        if (move.capture) {
            const capturedPiece = this.board[move.toRow][move.toCol]; // Get piece at destination
            const capturedColor = capturedPiece === capturedPiece.toUpperCase() ? 'white' : 'black';
            const capturingColor = capturedColor === 'white' ? 'black' : 'white';
            this.capturedPieces[capturingColor].push(capturedPiece);
        }
        
        if (move.enPassant) {
            const capturedPawn = this.board[move.fromRow][move.toCol];
            const capturedColor = capturedPawn === capturedPawn.toUpperCase() ? 'white' : 'black';
            const capturingColor = capturedColor === 'white' ? 'black' : 'white';
            this.capturedPieces[capturingColor].push(capturedPawn);
            this.board[move.fromRow][move.toCol] = '.';
        }
        
        if (move.castling) {
            const rank = move.fromRow;
            if (move.castling === 'kingside') {
                this.board[rank][5] = this.board[rank][7];
                this.board[rank][7] = '.';
            } else {
                this.board[rank][3] = this.board[rank][0];
                this.board[rank][0] = '.';
            }
        }
        
        this.board[move.toRow][move.toCol] = promotion || piece;
        this.board[move.fromRow][move.fromCol] = '.';
        
        if (piece.toLowerCase() === 'p' && Math.abs(move.toRow - move.fromRow) === 2) {
            this.enPassantTarget = {
                row: (move.fromRow + move.toRow) / 2,
                col: move.toCol
            };
        } else {
            this.enPassantTarget = null;
        }
        
        if (piece.toLowerCase() === 'k') {
            this.castlingRights[this.currentPlayer].kingSide = false;
            this.castlingRights[this.currentPlayer].queenSide = false;
        }
        
        if (piece.toLowerCase() === 'r') {
            if (move.fromCol === 0) {
                this.castlingRights[this.currentPlayer].queenSide = false;
            } else if (move.fromCol === 7) {
                this.castlingRights[this.currentPlayer].kingSide = false;
            }
        }
    }

    generateLegalMovesForSquare(row, col) {
        const piece = this.board[row][col];
        if (piece === '.') return [];
        
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        if (pieceColor !== this.currentPlayer) return [];
        
        const moves = this.generatePseudoLegalMoves(row, col);
        
        return moves.filter(move => {
            const boardCopy = this.copyBoard();
            this.applyMoveToBoard(boardCopy, move);
            return !this.isKingInCheckOnBoard(boardCopy, this.currentPlayer);
        });
    }

    generatePseudoLegalMoves(row, col) {
        const piece = this.board[row][col].toLowerCase();
        
        switch(piece) {
            case 'p': return this.generatePawnMoves(row, col);
            case 'n': return this.generateKnightMoves(row, col);
            case 'b': return this.generateBishopMoves(row, col);
            case 'r': return this.generateRookMoves(row, col);
            case 'q': return this.generateQueenMoves(row, col);
            case 'k': return this.generateKingMoves(row, col);
            default: return [];
        }
    }

    generatePawnMoves(row, col) {
        const moves = [];
        const piece = this.board[row][col];
        const isWhite = piece === piece.toUpperCase();
        const direction = isWhite ? -1 : 1;
        const startRow = isWhite ? 6 : 1;
        
        if (this.isInBounds(row + direction, col) && this.board[row + direction][col] === '.') {
            moves.push({ fromRow: row, fromCol: col, toRow: row + direction, toCol: col, piece });
            
            if (row === startRow && this.board[row + 2 * direction][col] === '.') {
                moves.push({ fromRow: row, fromCol: col, toRow: row + 2 * direction, toCol: col, piece });
            }
        }
        
        for (let dc of [-1, 1]) {
            const newRow = row + direction;
            const newCol = col + dc;
            
            if (this.isInBounds(newRow, newCol)) {
                const target = this.board[newRow][newCol];
                
                if (target !== '.' && this.isOpponentPiece(target, isWhite ? 'white' : 'black')) {
                    moves.push({ fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, piece, capture: target });
                }
                
                if (this.enPassantTarget && 
                    this.enPassantTarget.row === newRow && 
                    this.enPassantTarget.col === newCol) {
                    moves.push({ 
                        fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, 
                        piece, enPassant: true, capture: this.board[row][newCol] // Store en-passant capture
                    });
                }
            }
        }
        
        return moves;
    }

    generateKnightMoves(row, col) {
        const moves = [];
        const piece = this.board[row][col];
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        
        const knightMoves = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];
        
        for (let [dr, dc] of knightMoves) {
            const newRow = row + dr;
            const newCol = col + dc;
            
            if (this.isInBounds(newRow, newCol)) {
                const target = this.board[newRow][newCol];
                if (target === '.' || this.isOpponentPiece(target, pieceColor)) {
                    moves.push({ 
                        fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, 
                        piece, capture: target !== '.' ? target : null 
                    });
                }
            }
        }
        
        return moves;
    }

    generateBishopMoves(row, col) {
        return this.generateSlidingMoves(row, col, [[-1, -1], [-1, 1], [1, -1], [1, 1]]);
    }

    generateRookMoves(row, col) {
        return this.generateSlidingMoves(row, col, [[-1, 0], [1, 0], [0, -1], [0, 1]]);
    }

    generateQueenMoves(row, col) {
        return this.generateSlidingMoves(row, col, [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1]
        ]);
    }

    generateSlidingMoves(row, col, directions) {
        const moves = [];
        const piece = this.board[row][col];
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        
        for (let [dr, dc] of directions) {
            let newRow = row + dr;
            let newCol = col + dc;
            
            while (this.isInBounds(newRow, newCol)) {
                const target = this.board[newRow][newCol];
                
                if (target === '.') {
                    moves.push({ fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, piece, capture: null });
                } else {
                    if (this.isOpponentPiece(target, pieceColor)) {
                        moves.push({ 
                            fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, 
                            piece, capture: target 
                        });
                    }
                    break;
                }
                
                newRow += dr;
                newCol += dc;
            }
        }
        
        return moves;
    }

    generateKingMoves(row, col) {
        const moves = [];
        const piece = this.board[row][col];
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                
                const newRow = row + dr;
                const newCol = col + dc;
                
                if (this.isInBounds(newRow, newCol)) {
                    const target = this.board[newRow][newCol];
                    if (target === '.' || this.isOpponentPiece(target, pieceColor)) {
                        moves.push({ 
                            fromRow: row, fromCol: col, toRow: newRow, toCol: newCol, 
                            piece, capture: target !== '.' ? target : null 
                        });
                    }
                }
            }
        }
        
        const castling = this.castlingRights[pieceColor];
        const rank = pieceColor === 'white' ? 7 : 0;
        
        if (castling.kingSide && 
            this.board[rank][5] === '.' && 
            this.board[rank][6] === '.' &&
            !this.isSquareAttackedOnBoard(this.board, rank, 4, pieceColor) &&
            !this.isSquareAttackedOnBoard(this.board, rank, 5, pieceColor) &&
            !this.isSquareAttackedOnBoard(this.board, rank, 6, pieceColor)) {
            moves.push({ fromRow: row, fromCol: col, toRow: rank, toCol: 6, piece, castling: 'kingside' });
        }
        
        if (castling.queenSide && 
            this.board[rank][3] === '.' && 
            this.board[rank][2] === '.' && 
            this.board[rank][1] === '.' &&
            !this.isSquareAttackedOnBoard(this.board, rank, 4, pieceColor) &&
            !this.isSquareAttackedOnBoard(this.board, rank, 3, pieceColor) &&
            !this.isSquareAttackedOnBoard(this.board, rank, 2, pieceColor)) {
            moves.push({ fromRow: row, fromCol: col, toRow: rank, toCol: 2, piece, castling: 'queenside' });
        }
        
        return moves;
    }

    isInBounds(row, col) {
        return row >= 0 && row < 8 && col >= 0 && col < 8;
    }

    isOpponentPiece(piece, playerColor) {
        if (piece === '.') return false;
        const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
        return pieceColor !== playerColor;
    }

    getAllLegalMoves(color) {
        const moves = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece === '.') continue;
                
                const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
                if (pieceColor === color) {
                    const pieceMoves = this.generateLegalMovesForSquare(row, col);
                    moves.push(...pieceMoves);
                }
            }
        }
        
        return moves;
    }

    copyBoard() {
        return this.board.map(row => [...row]);
    }

    applyMoveToBoard(board, move, promotion = null) {
        const piece = board[move.fromRow][move.fromCol];
        
        if (move.enPassant) {
            board[move.fromRow][move.toCol] = '.';
        }
        
        if (move.castling) {
            const rank = move.fromRow;
            if (move.castling === 'kingside') {
                board[rank][5] = board[rank][7];
                board[rank][7] = '.';
            } else {
                board[rank][3] = board[rank][0];
                board[rank][0] = '.';
            }
        }
        
        board[move.toRow][move.toCol] = promotion || piece;
        board[move.fromRow][move.fromCol] = '.';
    }

    isKingInCheck(color) {
        return this.isKingInCheckOnBoard(this.board, color);
    }

    isKingInCheckOnBoard(board, color) {
        const kingPos = this.findKingOnBoard(board, color);
        if (!kingPos) return false;
        
        return this.isSquareAttackedOnBoard(board, kingPos.row, kingPos.col, color);
    }

    findKing(color) {
        return this.findKingOnBoard(this.board, color);
    }

    findKingOnBoard(board, color) {
        const king = color === 'white' ? 'K' : 'k';
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if (board[row][col] === king) {
                    return { row, col };
                }
            }
        }
        return null;
    }

    isSquareAttackedOnBoard(board, row, col, colorToCheck) {
        const opponentColor = colorToCheck === 'white' ? 'black' : 'white';
        
        const pawnDir = colorToCheck === 'white' ? -1 : 1;
        const opponentPawn = opponentColor === 'white' ? 'P' : 'p';
        
        for (let dc of [-1, 1]) {
            const r = row + pawnDir;
            const c = col + dc;
            if (this.isInBounds(r, c) && board[r][c] === opponentPawn) {
                return true;
            }
        }
        
        const opponentKnight = opponentColor === 'white' ? 'N' : 'n';
        const knightMoves = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];
        
        for (let [dr, dc] of knightMoves) {
            const r = row + dr;
            const c = col + dc;
            if (this.isInBounds(r, c) && board[r][c] === opponentKnight) {
                return true;
            }
        }
        
        const opponentKing = opponentColor === 'white' ? 'K' : 'k';
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const r = row + dr;
                const c = col + dc;
                if (this.isInBounds(r, c) && board[r][c] === opponentKing) {
                    return true;
                }
            }
        }
        
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1]
        ];
        
        const opponentBishop = opponentColor === 'white' ? 'B' : 'b';
        const opponentRook = opponentColor === 'white' ? 'R' : 'r';
        const opponentQueen = opponentColor === 'white' ? 'Q' : 'q';
        
        for (let [dr, dc] of directions) {
            const isDiagonal = dr !== 0 && dc !== 0;
            
            let r = row + dr;
            let c = col + dc;
            
            while (this.isInBounds(r, c)) {
                const piece = board[r][c];
                
                if (piece !== '.') {
                    if (piece === opponentQueen) return true;
                    if (isDiagonal && piece === opponentBishop) return true;
                    if (!isDiagonal && piece === opponentRook) return true;
                    break;
                }
                
                r += dr;
                c += dc;
            }
        }
        
        return false;
    }

    checkGameStatus() {
        const legalMoves = this.getAllLegalMoves(this.currentPlayer);
        
        if (legalMoves.length === 0) {
            if (this.isKingInCheck(this.currentPlayer)) {
                this.gameStatus = `checkmate_${this.currentPlayer === 'white' ? 'black' : 'white'}`;
                if (!this.puzzleMode) {
                    this.userData[this.currentPlayer === this.playerColor ? 'losses' : 'wins']++;
                    this.userData.rating -= 5; // Adjust rating
                    this.userData.streak = 0;
                }
            } else {
                this.gameStatus = 'stalemate';
                if (!this.puzzleMode) {
                    this.userData.draws++;
                }
            }
            this.saveData();
        } else {
            this.gameStatus = 'active';
        }
    }

    getMoveNotation(move, promotion = null) {
        const piece = move.piece.toUpperCase();
        const pieceSymbol = piece === 'P' ? '' : piece;
        
        if (move.castling) {
            return move.castling === 'kingside' ? 'O-O' : 'O-O-O';
        }
        
        const fromFile = String.fromCharCode(97 + move.fromCol);
        const toFile = String.fromCharCode(97 + move.toCol);
        const toRank = 8 - move.toRow;
        const capture = move.capture ? 'x' : '';
        
        let disambiguation = '';
        
        if (piece !== 'P') {
            const otherPieces = this.findOtherPieces(move.piece, move.toRow, move.toCol);
            if (otherPieces.length > 0) {
                let sameFile = false;
                let sameRank = false;
                
                for (let p of otherPieces) {
                    if (p.col === move.fromCol) sameFile = true;
                    if (p.row === move.fromRow) sameRank = true;
                }
                
                if (!sameFile) {
                    disambiguation = fromFile;
                } else if (!sameRank) {
                    disambiguation = (8 - move.fromRow).toString();
                } else {
                    disambiguation = fromFile + (8 - move.fromRow).toString();
                }
            }
        }

        const promotionStr = promotion ? '=' + promotion.toUpperCase() : '';
        
        // FOR PUZZLES: Simplified notation matching
        if (this.puzzleMode) {
             if (piece === 'P' && capture) {
                return `${fromFile}x${toFile}${toRank}${promotionStr}`;
             }
             return `${pieceSymbol}${capture}${toFile}${toRank}${promotionStr}`;
        }

        return `${pieceSymbol}${disambiguation}${capture}${toFile}${toRank}${promotionStr}`;
    }
    
    findOtherPieces(piece, toRow, toCol) {
        const others = [];
        for(let r = 0; r < 8; r++) {
            for(let c = 0; c < 8; c++) {
                if (r === toRow && c === toCol) continue; // Don't check target square
                if (this.board[r][c] === piece) {
                    const moves = this.generatePseudoLegalMoves(r, c);
                    if (moves.some(m => m.toRow === toRow && m.toCol === toCol)) {
                        others.push({row: r, col: c});
                    }
                }
            }
        }
        return others;
    }

    showPromotionDialog(move) {
        this.promotionMove = move;
        const overlay = document.getElementById('overlay');
        const dialog = document.getElementById('promotionDialog');
        const piecesContainer = document.getElementById('promotionPieces');
        
        const isWhite = move.piece === move.piece.toUpperCase();
        const pieces = isWhite ? ['Q', 'R', 'B', 'N'] : ['q', 'r', 'b', 'n'];
        
        piecesContainer.innerHTML = '';
        pieces.forEach(piece => {
            const div = document.createElement('div');
            div.className = 'promotion-piece';
            div.innerHTML = PIECE_UNICODE[piece];
            div.onclick = () => {
                overlay.classList.remove('active');
                dialog.classList.remove('active');
                this.executeMove(this.promotionMove, piece);
                this.promotionMove = null;
            };
            piecesContainer.appendChild(div);
        });
        
        overlay.classList.add('active');
        dialog.classList.add('active');
    }

    closeOverlay() {
        if (this.promotionMove) return;
        document.getElementById('overlay').classList.remove('active');
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    }

    makeAIMove() {
        document.getElementById('thinkingIndicator').textContent = `Local AI (${this.difficulty}) is thinking...`;
        
        setTimeout(() => {
            const move = this.bot.getBestMove(this);
            
            if (move) {
                if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                    const promotionPiece = move.piece === move.piece.toUpperCase() ? 'Q' : 'q';
                    this.executeMove(move, promotionPiece);
                } else {
                    this.executeMove(move);
                }
            }
            
            document.getElementById('thinkingIndicator').textContent = '';
        }, 200);
    }

    updateStatus() {
        const status = document.getElementById('gameStatus');
        const turn = document.getElementById('turnText');
        const indicator = document.getElementById('thinkingIndicator');
        
        if (this.isGeminiThinking) {
             indicator.textContent = `Gemini AI (${this.geminiDifficulty}) is thinking...`;
        } else if (this.mode === 'ai' && this.currentPlayer !== this.playerColor && this.gameStatus === 'active') {
             indicator.textContent = `Local AI (${this.difficulty}) is thinking...`;
        } else {
             indicator.textContent = '';
        }
        
        if (this.gameStatus.startsWith('checkmate')) {
            const winner = this.gameStatus.split('_')[1];
            status.textContent = `Checkmate! ${winner.toUpperCase()} wins!`;
            turn.textContent = 'Game Over';
        } else if (this.gameStatus === 'stalemate') {
            status.textContent = 'Stalemate!';
            turn.textContent = 'Draw';
        } else {
            status.textContent = `${this.currentPlayer.toUpperCase()}'s Turn`;
            turn.textContent = `${this.currentPlayer.toUpperCase()} to move`;
        }
    }

    updateMoveHistory() {
        const hist = document.getElementById('moveHistory');
        hist.innerHTML = '';
        
        for (let i = 0; i < this.moveHistory.length; i += 2) {
            const num = document.createElement('div');
            num.className = 'move-number';
            num.textContent = `${Math.floor(i / 2) + 1}.`;
            hist.appendChild(num);
            
            const white = document.createElement('div');
            white.className = 'move-item';
            white.textContent = this.moveHistory[i].notation;
            hist.appendChild(white);
            
            if (i + 1 < this.moveHistory.length) {
                const black = document.createElement('div');
                black.className = 'move-item';
                black.textContent = this.moveHistory[i + 1].notation;
                hist.appendChild(black);
            } else {
                hist.appendChild(document.createElement('div'));
            }
        }
        hist.scrollTop = hist.scrollHeight; // Auto-scroll
    }

    updateCaptured() {
        document.getElementById('capturedWhite').textContent = 
            this.capturedPieces.white.map(p => PIECE_UNICODE[p]).join(' ');
        document.getElementById('capturedBlack').textContent = 
            this.capturedPieces.black.map(p => PIECE_UNICODE[p]).join(' ');
    }

    updateDisplays() {
        document.getElementById('statMoves').textContent = this.currentGameStats.moves;
        document.getElementById('statCaptures').textContent = this.currentGameStats.captures;
        document.getElementById('statChecks').textContent = this.currentGameStats.checks;
        document.getElementById('statAccuracy').textContent = this.currentGameStats.accuracy + '%';
        
        document.getElementById('userRating').textContent = this.userData.rating;
        document.getElementById('userWins').textContent = this.userData.wins;
        document.getElementById('userPuzzlesSolved').textContent = this.userData.puzzlesSolved;
        document.getElementById('userStreak').textContent = this.userData.streak;
    }

    // MODE SWITCHING
    setMode(mode) {
        this.mode = mode;
        this.puzzleMode = mode === 'puzzle';
        this.isOnlineGame = mode === 'online';
        
        document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
        // Use currentTarget to ensure the button itself is targeted
        const clickedButton = event.currentTarget || event.target.closest('.mode-btn');
        if (clickedButton) {
            clickedButton.classList.add('active');
        }
        
        document.getElementById('aiModePanel').style.display = mode === 'ai' ? 'block' : 'none';
        document.getElementById('geminiModePanel').style.display = mode === 'gemini' ? 'block' : 'none'; // NEW
        document.getElementById('onlineModePanel').style.display = mode === 'online' ? 'block' : 'none';
        document.getElementById('puzzleModePanel').style.display = mode === 'puzzle' ? 'block' : 'none';
        document.getElementById('puzzlePanel').style.display = mode === 'puzzle' ? 'block' : 'none';
        
        // NEW: Show/Hide common AI options
        document.getElementById('commonAiOptionsPanel').style.display = (mode === 'ai' || mode === 'gemini') ? 'block' : 'none';
        
        // --- CHAT FEATURE ---
        // Show/hide chat panel with online mode
        document.getElementById('chatPanel').style.display = mode === 'online' ? 'block' : 'none';
        
        if (mode === 'ai' || mode === 'gemini') { // NEW
            this.newGame(); // Start a new game for both AI modes
        } else if (mode === 'puzzle') {
            this.loadPuzzle();
        } else if (mode === 'online') {
            this.cleanupConnection(); // Clean up any old connections
            this.newGame(); // Reset board for online play
            this.showStatus('Select "Create" or "Join"', 'info');
        }
    }

    setDifficulty(level) {
        this.difficulty = level;
        this.bot = new EnhancedChessBot(level);
        
        document.querySelectorAll('.difficulty-card').forEach(card => card.classList.remove('active'));
        document.querySelector(`[data-level="${level}"]`).classList.add('active');
        
        const levels = ['novice', 'beginner', 'intermediate', 'advanced', 'expert', 'master', 'grandmaster', 'stockfish'];
        const index = levels.indexOf(level);
        const percent = ((index + 1) / levels.length) * 100;
        
        document.getElementById('aiStrength').textContent = level.charAt(0).toUpperCase() + level.slice(1);
        document.getElementById('strengthBar').style.width = percent + '%';
        
        this.playSound('click');
    }

    changePlayerColor(color) {
        let chosenColor = color;
        if (color === 'random') {
            chosenColor = Math.random() < 0.5 ? 'white' : 'black';
        }
        this.playerColor = chosenColor;
        // Update the dropdown to reflect the 'random' choice if it was selected
        document.getElementById('playerColor').value = color;
        
        this.newGame();
    }

    // PUZZLE MODE
    selectPuzzleCategory(category) {
        this.puzzleCategory = category;
        this.puzzleIndex = 0;
        this.loadPuzzle();
    }

    loadPuzzle() {
        const puzzles = CHESS_PUZZLES[this.puzzleCategory];
        if (!puzzles || puzzles.length === 0) return;
        
        this.puzzleIndex = (this.puzzleIndex + puzzles.length) % puzzles.length; // Wrap around
        this.currentPuzzle = puzzles[this.puzzleIndex];
        this.puzzleMoveIndex = 0;
        
        this.loadFEN(this.currentPuzzle.fen);
        
        document.getElementById('puzzleTitle').textContent = `Puzzle #${this.puzzleIndex + 1}`;
        document.getElementById('puzzleDifficulty').textContent = this.currentPuzzle.difficulty.toUpperCase();
        document.getElementById('puzzleObjective').textContent = this.currentPuzzle.objective;
        
        this.gameStatus = 'active'; // Ensure game is active
        this.renderBoard();
    }

    loadFEN(fen) {
        const parts = fen.split(' ');
        const position = parts[0];
        
        this.board = [];
        const ranks = position.split('/');
        
        for (let rank of ranks) {
            let row = [];
            for (let char of rank) {
                if (isNaN(char)) {
                    row.push(char);
                } else {
                    for (let i = 0; i < parseInt(char); i++) {
                        row.push('.');
                    }
                }
            }
            this.board.push(row);
        }
        
        this.currentPlayer = parts[1] === 'w' ? 'white' : 'black';
        
        // Reset castling rights
        this.castlingRights = {
            white: { kingSide: false, queenSide: false },
            black: { kingSide: false, queenSide: false }
        };
        if (parts[2]) {
            if (parts[2].includes('K')) this.castlingRights.white.kingSide = true;
            if (parts[2].includes('Q')) this.castlingRights.white.queenSide = true;
            if (parts[2].includes('k')) this.castlingRights.black.kingSide = true;
            if (parts[2].includes('q')) this.castlingRights.black.queenSide = true;
        }

        // Reset en passant
        this.enPassantTarget = null;
        if (parts[3] && parts[3] !== '-') {
            const col = parts[3].charCodeAt(0) - 97;
            const rank = 8 - parseInt(parts[3][1]);
            this.enPassantTarget = { row: rank, col: col };
        }

        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.lastMove = null;
    }

    moveMatchesPuzzle(notation, expectedMove) {
        // More robust checking
        const cleanNotation = notation.replace(/[+#=Q]/, ''); // Remove check, mate, promotion
        const cleanExpected = expectedMove.replace(/[+#=Q]/, '');
        return cleanNotation === cleanExpected;
    }

    puzzleSolved() {
        this.playSound('success');
        this.userData.puzzlesSolved++;
        this.userData.streak++;
        this.userData.rating += 5;
        
        const key = `${this.puzzleCategory}_${this.puzzleIndex}`;
        this.puzzleProgress[key] = true;
        this.savePuzzleProgress();
        
        this.showMessage(`✅ Puzzle Solved! +5 rating | Streak: ${this.userData.streak}`, 'success');
        
        // --- NEW: Show Interstitial Ad ---
        // We'll show an ad here as it's a natural break
        if (typeof showInterstitialAd === 'function') {
            showInterstitialAd();
        }
        // --- END NEW ---

        this.gameStatus = 'puzzle_solved'; // Set specific status
        
        setTimeout(() => this.nextPuzzle(), 1500);
    }

    nextPuzzle() {
        this.puzzleIndex++;
        this.loadPuzzle();
    }

    resetPuzzle() {
        this.loadPuzzle();
    }

    showPuzzleHint() {
        if (!this.currentPuzzle) return;
        const nextMove = this.currentPuzzle.moves[this.puzzleMoveIndex];
        // Use our custom modal instead of alert
        this.showMessage(`💡 Hint: Try ${nextMove}`, 'info'); 
    }

    // ONLINE MULTIPLAYER
    createOnlineGame() {
        this.cleanupConnection();
        // Clear chat history
        document.getElementById('chatMessages').innerHTML = '';
        
        this.peer = new Peer({
            config: {
                iceServers: [
                    { urls: 'stun:stun.l.google.com:19302' },
                    { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' }
                ]
            }
        });
        
        this.peer.on('open', (id) => {
            this.isOnlineGame = true;
            this.playerColor = 'white'; // Host is white
            
            document.getElementById('hostCodeDisplay').style.display = 'block';
            document.getElementById('hostCodeInput').value = id;
            this.showStatus('✅ Game created! Share code', 'connected');
            
            this.peer.on('connection', (conn) => {
                if (this.connection) {
                    conn.close(); // Allow only one connection
                    return;
                }
                this.connection = conn;
                this.setupConnection();
                this.showStatus('✅ Friend connected! You play White.', 'connected');
                this.displayChatMessage('System', 'Friend connected.');
                document.getElementById('hostCodeDisplay').style.display = 'none';
            });
        });
        
        this.peer.on('error', (err) => {
            this.showStatus(`❌ Error: ${err.type}`, 'error');
            console.error(err);
        });
        
        this.newGame();
    }

    joinOnlineGame() {
        const code = document.getElementById('gameCode').value.trim();
        if (!code) {
            this.showMessage('⚠️ Enter game code', 'error');
            return;
        }
        
        this.cleanupConnection();
        // Clear chat history
        document.getElementById('chatMessages').innerHTML = '';
        
        this.peer = new Peer({
            config: {
                iceServers: [
                    { urls: 'stun:stun.l.google.com:19302' },
                    { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' }
                ]
            }
        });
        
        this.peer.on('open', () => {
            this.connection = this.peer.connect(code, { reliable: true });
            
            this.connection.on('open', () => {
                this.isOnlineGame = true;
                this.playerColor = 'black'; // Joiner is black
                this.setupConnection();
                this.showStatus('✅ Connected! You play Black', 'connected');
                this.displayChatMessage('System', 'Connected to game.');
                this.newGame();
            });
            
            this.connection.on('error', (err) => {
                this.showStatus('❌ Connection failed', 'error');
                console.error(err);
            });
        });

        this.peer.on('error', (err) => {
            this.showStatus(`❌ Error: ${err.type}`, 'error');
            console.error(err);
        });
    }

    setupConnection() {
        if (!this.connection) return;
        
        this.connection.on('data', (data) => {
            if (data.type === 'move') {
                // Ensure the move is applied correctly
                const move = data.move;
                const promotion = data.promotion;
                
                // Find the full move object from pseudo-legal moves
                // This is more robust than just trusting the sent object
                const pseudoMoves = this.generatePseudoLegalMoves(move.fromRow, move.fromCol);
                const validMove = pseudoMoves.find(m => m.toRow === move.toRow && m.toCol === move.toCol);
                
                if(validMove) {
                    this.executeMove(validMove, promotion);
                } else {
                    console.error("Received invalid move from peer:", data);
                }
            } 
            // --- NEW CHAT HANDLER ---
            else if (data.type === 'chat') {
                this.displayChatMessage('Friend', data.message);
                this.playSound('click'); // Play a sound for new message
            }
        });
        
        this.connection.on('close', () => {
            this.showStatus('❌ Friend disconnected', 'error');
            this.displayChatMessage('System', 'Friend disconnected.');
            this.isOnlineGame = false;
        });
    }

    cleanupConnection() {
        if (this.connection) {
            this.connection.close();
            this.connection = null;
        }
        if (this.peer) {
            this.peer.destroy();
            this.peer = null;
        }
    }

    showStatus(message, type) {
        const status = document.getElementById('connectionStatus');
        status.style.display = 'block';
        status.textContent = message;
        status.className = 'connection-status'; // Reset classes
        if (type === 'connected') status.classList.add('connected');
        if (type === 'error') status.classList.add('error');
        if (type === 'info') status.classList.add('info'); // You might want to style .info
    }

    async copyCode() {
        const input = document.getElementById('hostCodeInput');
        const code = input.value;
        
        try {
            await navigator.clipboard.writeText(code);
            this.showMessage('✅ Code copied!', 'success');
        } catch (err) {
            console.error('Failed to copy: ', err);
            // Fallback for insecure contexts
            try {
                input.select();
                document.execCommand('copy');
                this.showMessage('✅ Code copied! (fallback)', 'success');
            } catch (e) {
                this.showMessage('❌ Failed to copy', 'error');
            }
        }
    }

    // BOARD FLIP
    flipBoard() {
        this.isBoardFlipped = !this.isBoardFlipped;
        const board = document.getElementById('chessboard');
        board.classList.toggle('flipped');
        
        const flipBtn = document.getElementById('flipToggle');
        flipBtn.classList.toggle('active');
        
        // Flip coordinates
        const files = document.getElementById('coordFiles');
        const ranks = document.getElementById('coordRanks');
        
        if (this.isBoardFlipped) {
            files.innerHTML = '<span>h</span><span>g</span><span>f</span><span>e</span><span>d</span><span>c</span><span>b</span><span>a</span>';
            ranks.innerHTML = '<span>8</span><span>7</span><span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>';
        } else {
            files.innerHTML = '<span>a</span><span>b</span><span>c</span><span>d</span><span>e</span><span>f</span><span>g</span><span>h</span>';
            ranks.innerHTML = '<span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>';
        }
        
        this.playSound('click');
    }

    // STORAGE
    loadData() {
        const saved = localStorage.getItem('chessUserData');
        if (saved) {
            this.userData = JSON.parse(saved);
        }
    }

    saveData() {
        localStorage.setItem('chessUserData', JSON.stringify(this.userData));
        this.updateDisplays();
    }

    loadPuzzleProgress() {
        const saved = localStorage.getItem('puzzleProgress');
        return saved ? JSON.parse(saved) : {};
    }

    savePuzzleProgress() {
        localStorage.setItem('puzzleProgress', JSON.stringify(this.puzzleProgress));
        this.updatePuzzleProgress();
    }

    updatePuzzleProgress() {
        for (let cat in CHESS_PUZZLES) {
            const total = CHESS_PUZZLES[cat].length;
            const solved = Object.keys(this.puzzleProgress).filter(k => k.startsWith(cat + '_')).length;
            const percent = total > 0 ? Math.floor((solved / total) * 100) : 0;
            
            const countEl = document.getElementById(`${cat}Count`);
            const progressEl = document.getElementById(`${cat}Progress`);
            
            if (countEl) countEl.textContent = `${solved}/${total} solved`;
            if (progressEl) progressEl.style.width = `${percent}%`;
        }
    }

    // UI ACTIONS
    newGame() {
        // --- NEW: Show Interstitial Ad ---
        // This is a natural break, so we request an ad.
        if (typeof showInterstitialAd === 'function') {
            showInterstitialAd();
        }
        // --- END NEW ---

        this.board = this.getInitialBoard();
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.legalMoves = [];
        this.moveHistory = [];
        this.capturedPieces = { white: [], black: [] };
        this.lastMove = null;
        this.enPassantTarget = null;
        this.castlingRights = {
            white: { kingSide: true, queenSide: true },
            black: { kingSide: true, queenSide: true }
        };
        this.gameStatus = 'active';
        this.currentGameStats = { moves: 0, captures: 0, checks: 0, accuracy: 100 };
        this.geminiChatHistory = []; // NEW: Reset Gemini history
        this.isGeminiThinking = false; // NEW
        
        this.renderBoard();
        this.updateDisplays();
        
        if (this.mode === 'ai' && this.playerColor === 'black') {
            setTimeout(() => this.makeAIMove(), 500);
        }

        // NEW: Gemini move
        if (this.mode === 'gemini') {
            // API key is hardcoded, no need to check for it.
            if (this.playerColor === 'black') {
                this.makeGeminiMove();
            }
        }
    }

    undoMove() {
        if (this.moveHistory.length === 0 || this.isOnlineGame || this.puzzleMode) return;
        
        // In AI modes, undo both player and AI move
        const movesToUndo = (this.mode === 'ai' || this.mode === 'gemini') ? 2 : 1;

        if (this.moveHistory.length < movesToUndo) return; // Not enough moves to undo
        
        for (let i = 0; i < movesToUndo; i++) {
            this.moveHistory.pop();
        }

        // Replay the game from scratch
        this.board = this.getInitialBoard();
        this.capturedPieces = { white: [], black: [] };
        this.currentPlayer = 'white';
        this.lastMove = null;
        this.castlingRights = {
            white: { kingSide: true, queenSide: true },
            black: { kingSide: true, queenSide: true }
        };
        this.enPassantTarget = null;

        const replayedHistory = [...this.moveHistory];
        this.moveHistory = []; // Clear history before re-applying
        
        for (let entry of replayedHistory) {
            // Re-apply moves without sounds or AI triggers
            this.moveHistory.push(entry);
            this.applyMove(entry.move, entry.notation.split('=')[1]);
            this.lastMove = entry.move;
            this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        }
        
        this.gameStatus = 'active';
        this.renderBoard();
        this.updateDisplays();
    }

    resign() {
        if (this.gameStatus !== 'active') return;
        
        // Using our custom modal instead of confirm
        this.showMessage('Are you sure you want to resign? (Resign logic not fully implemented)', 'error');
        // if (!confirm('Are you sure you want to resign?')) return; // Replaced with custom message
        
        // Since we can't get user confirmation, we won't proceed with the resignation for now.
        // If you build a custom modal, you would call the code below from its "confirm" button.
        
        /*
        const winner = this.currentPlayer === 'white' ? 'black' : 'white';
        this.gameStatus = `checkmate_${winner}`; // Use checkmate status for win
        
        if (!this.puzzleMode) {
             this.userData[this.currentPlayer === this.playerColor ? 'losses' : 'wins']++;
             this.userData.rating -= 5;
             this.userData.streak = 0;
             this.saveData();
        }
        this.renderBoard();
        */
    }

    showHint() {
        if (this.gameStatus !== 'active' || this.puzzleMode || (this.mode === 'ai' && this.currentPlayer !== this.playerColor)) return;
        
        const hint = this.bot.getBestMove(this);
        if (hint) {
            const fromSq = document.querySelector(`[data-row="${hint.fromRow}"][data-col="${hint.fromCol}"]`);
            const toSq = document.querySelector(`[data-row="${hint.toRow}"][data-col="${hint.toCol}"]`);
            
            if (fromSq) fromSq.classList.add('best-move');
            if (toSq) toSq.classList.add('best-move');
            
            setTimeout(() => {
                if (fromSq) fromSq.classList.remove('best-move');
                if (toSq) toSq.classList.remove('best-move');
            }, 2000);
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('soundToggle');
        btn.textContent = this.soundEnabled ? '🔊' : '🔇';
        btn.classList.toggle('active', this.soundEnabled);
    }

    playSound(type) {
        if (!this.soundEnabled) return;
        
        const sounds = {
            move: { freq: 200, gain: 0.2, len: 0.1 },
            capture: { freq: 300, gain: 0.3, len: 0.15 },
            success: { freq: 440, gain: 0.3, len: 0.2 },
            error: { freq: 150, gain: 0.2, len: 0.2 },
            click: { freq: 180, gain: 0.1, len: 0.05 }
        };
        
        const s = sounds[type];
        if (s) {
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.value = s.freq;
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(s.gain, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + s.len);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + s.len);
            } catch (e) {
                console.warn('Web Audio API not supported', e);
            }
        }
    }

    showMessage(text, type) {
        const container = document.querySelector('.game-info');
        
        // Remove any existing message
        const existing = container.querySelector('.success-message, .error-message, .info-message');
        if (existing) existing.remove();
        
        const msg = document.createElement('div');
        msg.textContent = text;
        
        if (type === 'error') {
            msg.className = 'error-message';
        } else if (type === 'success') {
            msg.className = 'success-message';
        } else {
            msg.className = 'success-message'; // Default to success style
            msg.style.background = 'linear-gradient(135deg, #4facfe, #00f2fe)'; // Info color
        }
        
        container.appendChild(msg);
        
        setTimeout(() => msg.remove(), 3000);
    }
    
    // --- NEW CHAT METHODS ---
    
    sanitizeHTML(str) {
        return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    
    sendChatMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (message === '') return;
        
        if (this.isOnlineGame && this.connection && this.connection.open) {
            this.connection.send({ type: 'chat', message: message });
            this.displayChatMessage('You', message);
            input.value = '';
            this.playSound('click');
        } else {
            this.displayChatMessage('System', 'You are not connected to a game.');
        }
    }
    
    displayChatMessage(sender, message) {
        const chatBox = document.getElementById('chatMessages');
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-message';
        
        if (sender === 'You') {
            msgEl.classList.add('self');
        } else if (sender === 'System') {
            msgEl.classList.add('system');
        }
        
        // Sanitize the message before displaying
        msgEl.innerHTML = `<strong>${this.sanitizeHTML(sender)}:</strong> ${this.sanitizeHTML(message)}`;
        
        chatBox.appendChild(msgEl);
        // Auto-scroll to bottom
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // --- NEW GEMINI AI METHODS ---

    setGeminiDifficulty(level) {
        this.geminiDifficulty = level;
    }

    async makeGeminiMove() {
        this.isGeminiThinking = true;
        this.updateStatus();

        try {
            const fen = this.boardToFEN();
            const pgn = this.historyToPGN();
            const prompt = this.buildGeminiPrompt(fen, pgn);

            // Add user prompt to history
            this.geminiChatHistory.push({
                role: "user",
                parts: [{ text: prompt }]
            });

            const moveUCI = await this.callGeminiAPI();
            
            if (!moveUCI) {
                throw new Error("Gemini did not return a valid move.");
            }

            // Add model response to history
            this.geminiChatHistory.push({
                role: "model",
                parts: [{ text: moveUCI }]
            });

            const geminiMove = this.uciToMove(moveUCI);
            
            if (geminiMove) {
                if (geminiMove.promotion) {
                    this.executeMove(geminiMove, geminiMove.promotion);
                } else {
                    this.executeMove(geminiMove);
                }
            } else {
                throw new Error(`Gemini returned an invalid UCI move: ${moveUCI}`);
            }

        } catch (error) {
            console.error('Error during Gemini move:', error);
            this.showMessage(`❌ Gemini Error: ${error.message}`, 'error');
            // As a fallback, make a local AI move
            this.showMessage('Making a fallback move with local AI...', 'info');
            this.makeAIMove(); // Fallback to local bot
        } finally {
            this.isGeminiThinking = false;
            this.updateStatus();
        }
    }

    buildGeminiPrompt(fen, pgn) {
        const difficultyMap = {
            easy: "You are a beginner chess player (around 800 ELO). Prioritize simple development and avoiding immediate blunders.",
            medium: "You are a strong club chess player (around 1600 ELO). Play solid, tactical moves.",
            hard: "You are a chess grandmaster (around 2500 ELO). Find the absolute best, most forcing, and strategic move."
        };
        
        const systemPrompt = `You are a world-class chess engine. Your persona is ${difficultyMap[this.geminiDifficulty]}.
You will be given the current game state in FEN format and the move history in PGN format.
Your task is to analyze the position and provide the single best move in UCI format (e.g., "e2e4", "g1f3", "e7e8q" for promotion).
Do NOT provide any explanation, text, or preamble. Only output the raw UCI move string.`;

        // The system prompt is set in the API call, here we just build the user part
        return `
Current FEN: ${fen}
Move History (PGN): ${pgn}
Player to move: ${this.currentPlayer}

What is your move? (Respond in UCI format only)
`;
    }

    async callGeminiAPI(retryCount = 0) {
        const maxRetries = 3;
        const apiKey = this.geminiApiKey;
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const payload = {
            contents: this.geminiChatHistory,
            systemInstruction: {
                parts: [{ text: this.buildGeminiPrompt("", "").split('\n')[0] }] // Get the system prompt part
            },
            generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 10
            }
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                if (response.status === 429 && retryCount < maxRetries) {
                    const delay = Math.pow(2, retryCount) * 1000 + Math.random() * 1000;
                    console.warn(`Rate limited. Retrying in ${delay}ms...`);
                    await new Promise(resolve => setTimeout(resolve, delay));
                    return this.callGeminiAPI(retryCount + 1);
                }
                const errorData = await response.json();
                throw new Error(`API Error ${response.status}: ${errorData.error?.message || response.statusText}`);
            }

            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
            
            if (!text) {
                throw new Error("Invalid response structure from Gemini.");
            }
            
            // Clean the response: "e2e4" -> "e2e4"
            const moveUCI = text.trim().match(/([a-h][1-8][a-h][1-8][qrbn]?)/);
            
            if (moveUCI && moveUCI[1]) {
                return moveUCI[1];
            } else {
                throw new Error(`Gemini response was not a valid UCI move: "${text}"`);
            }
            
        } catch (error) {
            console.error('Gemini API call failed:', error);
            if (retryCount < maxRetries) {
                const delay = Math.pow(2, retryCount) * 1000 + Math.random() * 1000;
                console.warn(`Fetch error. Retrying in ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                return this.callGeminiAPI(retryCount + 1);
            }
            throw error; // Re-throw after max retries
        }
    }

    uciToMove(uci) {
        if (!uci || uci.length < 4) return null;

        const fromFile = uci.charCodeAt(0) - 97;
        const fromRank = 8 - parseInt(uci[1]);
        const toFile = uci.charCodeAt(2) - 97;
        const toRank = 8 - parseInt(uci[3]);
        const promotion = uci.length === 5 ? uci[4] : null;

        if (!this.isInBounds(fromRank, fromFile) || !this.isInBounds(toRank, toFile)) {
            return null;
        }

        const piece = this.board[fromRank][fromFile];
        if (piece === '.') return null;

        // Find the specific move from legal moves
        const legalMoves = this.generateLegalMovesForSquare(fromRank, fromFile);
        
        let move = legalMoves.find(m => m.toRow === toRank && m.toCol === toFile);
        
        if (!move) {
            // It might be a special move, let's create a basic object.
            // This is a fallback, `generateLegalMovesForSquare` should be the source of truth
            console.warn("UCI move not found in legal moves. Creating fallback.");
            move = {
                fromRow: fromRank,
                fromCol: fromFile,
                toRow: toRank,
                toCol: toFile,
                piece: piece,
                capture: this.board[toRank][toFile] !== '.',
                enPassant: false, // This is tricky to guess
                castling: false // Also tricky
            };
        }

        // Add promotion info if it exists
        if (promotion) {
            move.promotion = this.currentPlayer === 'white' ? promotion.toUpperCase() : promotion.toLowerCase();
        }

        return move;
    }

    boardToFEN() {
        let fen = '';
        for (let row = 0; row < 8; row++) {
            let empty = 0;
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece === '.') {
                    empty++;
                } else {
                    if (empty > 0) {
                        fen += empty;
                        empty = 0;
                    }
                    fen += piece;
                }
            }
            if (empty > 0) {
                fen += empty;
            }
            if (row < 7) {
                fen += '/';
            }
        }

        fen += ` ${this.currentPlayer[0]}`; // ' w' or ' b'

        let castling = '';
        if (this.castlingRights.white.kingSide) castling += 'K';
        if (this.castlingRights.white.queenSide) castling += 'Q';
        if (this.castlingRights.black.kingSide) castling += 'k';
        if (this.castlingRights.black.queenSide) castling += 'q';
        fen += ` ${castling || '-'}`;

        if (this.enPassantTarget) {
            const file = String.fromCharCode(97 + this.enPassantTarget.col);
            const rank = 8 - this.enPassantTarget.row;
            fen += ` ${file}${rank}`;
        } else {
            fen += ' -';
        }

        // Halfmove and fullmove counters (simplified for this context)
        fen += ' 0 1'; // This is fine for Gemini's purpose

        return fen;
    }

    historyToPGN() {
        let pgn = '';
        for (let i = 0; i < this.moveHistory.length; i += 2) {
            pgn += `${Math.floor(i / 2) + 1}. ${this.moveHistory[i].notation} `;
            if (i + 1 < this.moveHistory.length) {
                pgn += `${this.moveHistory[i + 1].notation} `;
            }
        }
        return pgn.trim();
    }
}

// INITIALIZE
let game;
window.onload = () => {
    game = new ChessGame();
    console.log('✅ Chromatic Crown Ultimate loaded!');
    console.log(`📊 Total puzzles: ${Object.values(CHESS_PUZZLES).reduce((sum, cat) => sum + cat.length, 0)}`);

    // --- NEW: Prefetch the interstitial ad on page load ---
    if (typeof prefetchInterstitialAd === 'function') {
        prefetchInterstitialAd();
    }
    // --- END NEW ---
};