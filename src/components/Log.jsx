const Log = ({ turns }) => {
  return (
    <ol id="log">
      {turns.map((turn, index) => (
        <li key={`${turn.square.row}-${turn.square.col}`}>
          {turn.player} selected, {turn.square.row} row, {turn.square.col} col
        </li>
      ))}
    </ol>
  );
};

export default Log;
