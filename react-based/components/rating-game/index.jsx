import { useState } from 'react'
import './style.css'

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function findWinner(board) {
  const line = winningLines.find(([first, second, third]) => (
    board[first] && board[first] === board[second] && board[first] === board[third]
  ))
  return line ? board[line[0]] : null
}

function StarRating() {
  const [rating, setRating] = useState(0)
  const [preview, setPreview] = useState(0)
  const displayRating = preview || rating

  return (
    <section className="rating-panel" aria-labelledby="rating-title">
      <div className="game-section-heading">
        <div>
          <p className="game-kicker">Hover preview / click to save</p>
          <h3 id="rating-title">Star rating</h3>
        </div>
        <span className="game-index">01</span>
      </div>
      <div className="star-rating" role="radiogroup" aria-label="Rate this experience" onMouseLeave={() => setPreview(0)}>
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={rating === value}
            aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
            className={value <= displayRating ? 'star active' : 'star'}
            onMouseEnter={() => setPreview(value)}
            onFocus={() => setPreview(value)}
            onBlur={() => setPreview(0)}
            onClick={() => setRating(value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
                event.preventDefault()
                const nextValue = Math.min(5, value + 1)
                setRating(nextValue)
                event.currentTarget.parentElement.children[nextValue - 1].focus()
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
                event.preventDefault()
                const nextValue = Math.max(1, value - 1)
                setRating(nextValue)
                event.currentTarget.parentElement.children[nextValue - 1].focus()
              }
            }}
          >
            ★
          </button>
        ))}
      </div>
      <div className="rating-result" aria-live="polite">
        {rating ? `Your rating: ${rating} out of 5` : 'No rating selected'}
      </div>
    </section>
  )
}

function TicTacToe() {
  const [board, setBoard] = useState(() => Array(9).fill(null))
  const winner = findWinner(board)
  const isDraw = !winner && board.every(Boolean)
  const currentPlayer = board.filter(Boolean).length % 2 === 0 ? 'X' : 'O'

  function play(index) {
    if (board[index] || winner) return
    setBoard((current) => current.map((cell, cellIndex) => (cellIndex === index ? currentPlayer : cell)))
  }

  function reset() {
    setBoard(Array(9).fill(null))
  }

  return (
    <section className="game-panel" aria-labelledby="tic-title">
      <div className="game-section-heading">
        <div>
          <p className="game-kicker">Grid state / win conditions</p>
          <h3 id="tic-title">Tic-tac-toe</h3>
        </div>
        <button className="game-reset" type="button" onClick={reset}>Reset</button>
      </div>
      <p className="game-status" aria-live="polite">
        {winner ? `${winner} wins` : isDraw ? 'Draw game' : `Player ${currentPlayer}'s turn`}
      </p>
      <div className="tic-board" role="grid" aria-label="Tic-tac-toe board">
        {[0, 1, 2].map((row) => (
          <div className="tic-row" role="row" key={row}>
            {[0, 1, 2].map((column) => {
              const index = row * 3 + column
              const value = board[index]
              return (
                <button
                  key={column}
                  className={`tic-cell ${value ? `mark-${value.toLowerCase()}` : ''}`}
                  type="button"
                  role="gridcell"
                  aria-label={`Row ${row + 1}, column ${column + 1}${value ? `, ${value}` : ', empty'}`}
                  disabled={Boolean(value || winner || isDraw)}
                  onClick={() => play(index)}
                >
                  {value}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}

function RatingGame() {
  return (
    <div className="rating-game-demo">
      <StarRating />
      <TicTacToe />
    </div>
  )
}

export default RatingGame