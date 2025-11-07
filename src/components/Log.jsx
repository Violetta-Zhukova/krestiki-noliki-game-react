export default function Log({ turnsList }) {
  return (
    <ol id="log">
      {turnsList.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.player} сходил {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
}
