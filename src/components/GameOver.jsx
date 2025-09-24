const GameOver = ({ winner, onRematchClick }) => {
  return (
    <div id="game-over">
      <h2>Game Over</h2>
      {winner && <p>{winner}, Won!</p>}
      {!winner && <p>It`s Draw</p>}
      <p>
        <button onClick={onRematchClick}>Rematch!</button>
      </p>
    </div>
  );
};

export default GameOver;
