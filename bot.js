// --- ENHANCED: Renamed to clearly be middlegame tables ---
const PIECE_SQUARE_TABLES_MIDGAME = {
    'p': [
        [0,  0,  0,  0,  0,  0,  0,  0],
        [50, 50, 50, 50, 50, 50, 50, 50],
        [10, 10, 20, 30, 30, 20, 10, 10],
        [5,  5, 10, 27, 27, 10,  5,  5],
        [0,  0,  0, 25, 25,  0,  0,  0],
        [5, -5,-10,  0,  0,-10, -5,  5],
        [5, 10, 10,-25,-25, 10, 10,  5],
        [0,  0,  0,  0,  0,  0,  0,  0]
    ],
    'n': [
        [-50,-40,-30,-30,-30,-30,-40,-50],
        [-40,-20,  0,  5,  5,  0,-20,-40],
        [-30,  0, 10, 15, 15, 10,  0,-30],
        [-30,  5, 15, 20, 20, 15,  5,-30],
        [-30,  0, 15, 20, 20, 15,  0,-30],
        [-30,  5, 10, 15, 15, 10,  5,-30],
        [-40,-20,  0,  5,  5,  0,-20,-40],
        [-50,-40,-30,-30,-30,-30,-40,-50]
    ],
    'b': [
        [-20,-10,-10,-10,-10,-10,-10,-20],
        [-10,  5,  0,  0,  0,  0,  5,-10],
        [-10, 10, 10, 10, 10, 10, 10,-10],
        [-10,  0, 10, 10, 10, 10,  0,-10],
        [-10,  5,  5, 10, 10,  5,  5,-10],
        [-10,  0,  5, 10, 10,  5,  0,-10],
        [-10,  0,  0,  0,  0,  0,  0,-10],
        [-20,-10,-10,-10,-10,-10,-10,-20]
    ],
    'r': [
        [0,  0,  0,  5,  5,  0,  0,  0],
        [-5,  0,  0,  0,  0,  0,  0, -5],
        [-5,  0,  0,  0,  0,  0,  0, -5],
        [-5,  0,  0,  0,  0,  0,  0, -5],
        [-5,  0,  0,  0,  0,  0,  0, -5],
        [-5,  0,  0,  0,  0,  0,  0, -5],
        [5, 10, 10, 10, 10, 10, 10,  5],
        [0,  0,  0,  0,  0,  0,  0,  0]
    ],
    'q': [
        [-20,-10,-10, -5, -5,-10,-10,-20],
        [-10,  0,  5,  0,  0,  0,  0,-10],
        [-10,  5,  5,  5,  5,  5,  0,-10],
        [0,  0,  5,  5,  5,  5,  0, -5],
        [-5,  0,  5,  5,  5,  5,  0, -5],
        [-10,  0,  5,  5,  5,  5,  0,-10],
        [-10,  0,  0,  0,  0,  0,  0,-10],
        [-20,-10,-10, -5, -5,-10,-10,-20]
    ],
    'k': [ // This is King safety for opening/middlegame
        [20, 30, 10,  0,  0, 10, 30, 20],
        [20, 20,  0,  0,  0,  0, 20, 20],
        [-10,-20,-20,-20,-20,-20,-20,-10],
        [-20,-30,-30,-40,-40,-30,-30,-20],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30],
        [-30,-40,-40,-50,-50,-40,-40,-30]
    ]
};

// --- NEW: Endgame-specific tables ---
const PIECE_SQUARE_TABLES_ENDGAME = {
    'p': [ // Heavily rewards passed/promoting pawns
        [0,  0,  0,  0,  0,  0,  0,  0],
        [80, 80, 80, 80, 80, 80, 80, 80],
        [60, 60, 60, 60, 60, 60, 60, 60],
        [40, 40, 40, 40, 40, 40, 40, 40],
        [20, 20, 20, 20, 20, 20, 20, 20],
        [10, 10, 10, 10, 10, 10, 10, 10],
        [5,  5,  5,  5,  5,  5,  5,  5],
        [0,  0,  0,  0,  0,  0,  0,  0]
    ],
    'n': PIECE_SQUARE_TABLES_MIDGAME['n'], 
    'b': PIECE_SQUARE_TABLES_MIDGAME['b'],
    'r': PIECE_SQUARE_TABLES_MIDGAME['r'],
    'q': PIECE_SQUARE_TABLES_MIDGAME['q'],
    'k': [ // King activity is crucial in the endgame
        [-50,-30,-30,-30,-30,-30,-30,-50],
        [-30,-10,  0,  0,  0,  0,-10,-30],
        [-30,-10, 20, 30, 30, 20,-10,-30],
        [-30,-10, 30, 40, 40, 30,-10,-30],
        [-30,-10, 30, 40, 40, 30,-10,-30],
        [-30,-10, 20, 30, 30, 20,-10,-30],
        [-30,-20,-10,  0,  0,-10,-20,-30],
        [-50,-40,-30,-20,-20,-30,-40,-50]
    ]
};

const PIECE_VALUES = {
    'p': 100, 'n': 320, 'b': 330, 'r': 500, 'q': 900, 'k': 20000,
    'P': 100, 'N': 320, 'B': 330, 'R': 500, 'Q': 900, 'K': 20000
};

const PIECE_PHASE_VALUES = {
    'p': 0, 'n': 1, 'b': 1, 'r': 2, 'q': 4, 'k': 0
};
const MAX_GAME_PHASE = 24; // (1*4 (knights) + 1*4 (bishops) + 2*4 (rooks) + 4*2 (queens))

// --- ENHANCED: Bot class with new properties and methods ---
class EnhancedChessBot {
    constructor(difficulty) {
        this.difficulty = difficulty;
        this.setParams();
        
        this.gamePhase = MAX_GAME_PHASE;
        
        const mobilityParams = {
            novice: 0.1,
            beginner: 0.2,
            intermediate: 0.3,
            advanced: 0.4,
            expert: 0.5,
            master: 0.5,
            grandmaster: 0.5,
            stockfish: 0.5
        }
        this.mobilityWeight = mobilityParams[this.difficulty] || 0.3;
    }

    setParams() {
        const params = {
            novice: { depth: 1, randomness: 0.6, quiescenceDepth: 1 },
            beginner: { depth: 1, randomness: 0.4, quiescenceDepth: 1 },
            intermediate: { depth: 2, randomness: 0.2, quiescenceDepth: 2 },
            advanced: { depth: 3, randomness: 0.1, quiescenceDepth: 2 },
            expert: { depth: 4, randomness: 0.05, quiescenceDepth: 3 },
            master: { depth: 5, randomness: 0.02, quiescenceDepth: 3 },
            grandmaster: { depth: 6, randomness: 0, quiescenceDepth: 4 },
            stockfish: { depth: 7, randomness: 0, quiescenceDepth: 4 }
        };
        
        Object.assign(this, params[this.difficulty] || params.novice);
    }

    getBestMove(game) {
        this.updateGamePhase(game.board);
        
        const legalMoves = game.getAllLegalMoves(game.currentPlayer);
        if (legalMoves.length === 0) return null;
        
        if (Math.random() < this.randomness) {
            return legalMoves[Math.floor(Math.random() * legalMoves.length)];
        }
        
        const orderedMoves = this.orderMoves(game, legalMoves);
        
        let bestMove = null;
        let bestScore = -Infinity;
        const isMaximizing = game.currentPlayer === 'white';
        
        for (let move of orderedMoves) {
            const boardCopy = game.copyBoard();
            
            let promotionPiece = null;
            if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                promotionPiece = 'q'; // Auto-queen during search for simplicity
            }
            
            game.applyMoveToBoard(boardCopy, move, promotionPiece);
            
            let score = this.alphaBeta(game, boardCopy, this.depth - 1, -Infinity, Infinity, !isMaximizing);
            
            if (!isMaximizing) score = -score;
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }
        
        return bestMove;
    }

    orderMoves(game, moves) {
        const getMoveScore = (move) => {
            let score = 0;
            
            // 1. MVV-LVA (Most Valuable Victim - Least Valuable Attacker)
            if (move.capture) {
                score = 10 * PIECE_VALUES[move.capture.toUpperCase()] - PIECE_VALUES[move.piece.toUpperCase()];
            }
            
            // 2. Promotions
            if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                score += 900; // Queen value
            }
            
            // 3. TODO: Add scores for checks, killer moves, history heuristic
            return score;
        };
        
        return moves.sort((a, b) => getMoveScore(b) - getMoveScore(a));
    }

    updateGamePhase(board) {
        let phase = 0;
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                if (board[r][c] !== '.') {
                    phase += PIECE_PHASE_VALUES[board[r][c].toLowerCase()];
                }
            }
        }
        this.gamePhase = Math.min(MAX_GAME_PHASE, phase);
    }

    alphaBeta(game, board, depth, alpha, beta, isMaximizing) {
        // --- ENHANCED: Call Quiescence Search when main depth is reached ---
        if (depth === 0) {
            return this.quiescenceSearch(game, board, alpha, beta, isMaximizing, this.quiescenceDepth);
        }
        
        const color = isMaximizing ? 'white' : 'black';
        const moves = this.getAllMovesForBoard(game, board, color);
        
        if (moves.length === 0) {
            if (game.isKingInCheckOnBoard(board, color)) {
                return isMaximizing ? -100000 - depth : 100000 + depth;
            }
            return 0; // Stalemate
        }
        
        const orderedMoves = this.orderMoves(game, moves);
        
        if (isMaximizing) {
            let maxScore = -Infinity;
            for (let move of orderedMoves) {
                const boardCopy = board.map(row => [...row]);
                
                let promotionPiece = null;
                if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                    promotionPiece = 'q';
                }
                
                game.applyMoveToBoard(boardCopy, move, promotionPiece);
                const score = this.alphaBeta(game, boardCopy, depth - 1, alpha, beta, false);
                maxScore = Math.max(maxScore, score);
                alpha = Math.max(alpha, score);
                if (beta <= alpha) break;
            }
            return maxScore;
        } else {
            let minScore = Infinity;
            for (let move of orderedMoves) {
                const boardCopy = board.map(row => [...row]);
                
                let promotionPiece = null;
                if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                    promotionPiece = 'q';
                }
                
                game.applyMoveToBoard(boardCopy, move, promotionPiece);
                const score = this.alphaBeta(game, boardCopy, depth - 1, alpha, beta, true);
                minScore = Math.min(minScore, score);
                beta = Math.min(beta, score);
                if (beta <= alpha) break;
            }
            return minScore;
        }
    }

    // --- NEW: Quiescence Search ---
    quiescenceSearch(game, board, alpha, beta, isMaximizing, qDepth) {
        const standPatScore = this.evaluateBoard(game, board);
        
        if (qDepth === 0) {
            return standPatScore;
        }

        if (isMaximizing) {
            alpha = Math.max(alpha, standPatScore);
        } else {
            beta = Math.min(beta, standPatScore);
        }
        if (beta <= alpha) {
            return isMaximizing ? alpha : beta;
        }

        const color = isMaximizing ? 'white' : 'black';
        const allMoves = this.getAllMovesForBoard(game, board, color);
        
        const noisyMoves = allMoves.filter(move => 
            move.capture || 
            (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7))
        );

        if (noisyMoves.length === 0) {
            return standPatScore;
        }
        
        const orderedNoisyMoves = this.orderMoves(game, noisyMoves);

        if (isMaximizing) {
            let maxScore = standPatScore;
            for (let move of orderedNoisyMoves) {
                const boardCopy = board.map(row => [...row]);
                let promotionPiece = null;
                if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                    promotionPiece = 'q';
                }
                game.applyMoveToBoard(boardCopy, move, promotionPiece);

                const score = this.quiescenceSearch(game, boardCopy, alpha, beta, false, qDepth - 1);
                maxScore = Math.max(maxScore, score);
                alpha = Math.max(alpha, score);
                if (beta <= alpha) break;
            }
            return maxScore;
        } else {
            let minScore = standPatScore;
            for (let move of orderedNoisyMoves) {
                const boardCopy = board.map(row => [...row]);
                let promotionPiece = null;
                if (move.piece.toLowerCase() === 'p' && (move.toRow === 0 || move.toRow === 7)) {
                    promotionPiece = 'q';
                }
                game.applyMoveToBoard(boardCopy, move, promotionPiece);

                const score = this.quiescenceSearch(game, boardCopy, alpha, beta, true, qDepth - 1);
                minScore = Math.min(minScore, score);
                beta = Math.min(beta, score);
                if (beta <= alpha) break;
            }
            return minScore;
        }
    }


    getAllMovesForBoard(game, board, color) {
        const moves = [];
        const originalBoard = game.board;
        const originalPlayer = game.currentPlayer;
        game.board = board;
        game.currentPlayer = color;
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece === '.') continue;
                
                const pieceColor = piece === piece.toUpperCase() ? 'white' : 'black';
                if (pieceColor === color) {
                    const legalMoves = game.generateLegalMovesForSquare(row, col);
                    moves.push(...legalMoves);
                }
            }
        }
        
        game.board = originalBoard;
        game.currentPlayer = originalPlayer;
        return moves;
    }

    // --- ENHANCED: Full evaluation with positional logic ---
    evaluateBoard(game, board) {
        let whiteScore = 0;
        let blackScore = 0;

        let whiteBishops = 0;
        let blackBishops = 0;
        let whitePawnFiles = new Array(8).fill(0);
        let blackPawnFiles = new Array(8).fill(0);

        const phaseScalar = this.gamePhase / MAX_GAME_PHASE; // 1.0 = opening, 0.0 = endgame
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece === '.') continue;
                
                const isWhite = piece === piece.toUpperCase();
                const pieceLower = piece.toLowerCase();
                
                // 1. Material Score
                let materialScore = PIECE_VALUES[piece];
                
                // 2. Tapered Positional Score
                const tableRow = isWhite ? 7 - row : row;
                const tableCol = col;
                
                const mgScore = PIECE_SQUARE_TABLES_MIDGAME[pieceLower][tableRow][tableCol];
                const egScore = PIECE_SQUARE_TABLES_ENDGAME[pieceLower][tableRow][tableCol];
                
                const positionalScore = (mgScore * phaseScalar) + (egScore * (1 - phaseScalar));

                if (isWhite) {
                    whiteScore += materialScore + positionalScore;
                    if (pieceLower === 'p') whitePawnFiles[col]++;
                    if (pieceLower === 'b') whiteBishops++;
                } else {
                    blackScore += materialScore + positionalScore;
                    if (pieceLower === 'p') blackPawnFiles[col]++;
                    if (pieceLower === 'b') blackBishops++;
                }
            }
        }

        // --- NEW: 3. Advanced Positional Bonuses/Penalties ---
        
        // Bishop Pair Bonus (scales with game phase, more valuable in open endgames)
        const bishopPairBonus = 40 * (1 - phaseScalar); // 0 in opening, 40 in pure endgame
        if (whiteBishops >= 2) whiteScore += bishopPairBonus;
        if (blackBishops >= 2) blackScore += bishopPairBonus;

        // Pawn Structure & Rook Files
        const doubledPawnPenalty = 20;
        const isolatedPawnPenalty = 15;
        const rookSemiOpenFileBonus = 10;
        const rookOpenFileBonus = 15;

        for (let col = 0; col < 8; col++) {
            // Doubled Pawns
            if (whitePawnFiles[col] > 1) whiteScore -= (whitePawnFiles[col] - 1) * doubledPawnPenalty;
            if (blackPawnFiles[col] > 1) blackScore -= (blackPawnFiles[col] - 1) * doubledPawnPenalty;
            
            // Isolated Pawns
            const leftFriendly = (col === 0) ? 0 : whitePawnFiles[col - 1];
            const rightFriendly = (col === 7) ? 0 : whitePawnFiles[col + 1];
            if (whitePawnFiles[col] > 0 && leftFriendly === 0 && rightFriendly === 0) {
                whiteScore -= isolatedPawnPenalty;
            }
            const bleftFriendly = (col === 0) ? 0 : blackPawnFiles[col - 1];
            const brightFriendly = (col === 7) ? 0 : blackPawnFiles[col + 1];
            if (blackPawnFiles[col] > 0 && bleftFriendly === 0 && brightFriendly === 0) {
                blackScore -= isolatedPawnPenalty;
            }
        }

        // Rook on Open/Semi-Open Files (done in a separate loop for clarity)
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece === 'R') {
                    if (whitePawnFiles[col] === 0) {
                        if (blackPawnFiles[col] === 0) whiteScore += rookOpenFileBonus;
                        else whiteScore += rookSemiOpenFileBonus;
                    }
                } else if (piece === 'r') {
                    if (blackPawnFiles[col] === 0) {
                        if (whitePawnFiles[col] === 0) blackScore += rookOpenFileBonus;
                        else blackScore += rookSemiOpenFileBonus;
                    }
                }
            }
        }

        // 4. Mobility Score
        const whiteMoves = this.getAllMovesForBoard(game, board, 'white').length;
        const blackMoves = this.getAllMovesForBoard(game, board, 'black').length;
        
        whiteScore += whiteMoves * this.mobilityWeight;
        blackScore += blackMoves * this.mobilityWeight;

        // Final evaluation is from white's perspective
        return whiteScore - blackScore;
    }
}

