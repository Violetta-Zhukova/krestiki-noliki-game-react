export default function GameOver({ winner, onRestart }) {
  return (
    <div id="game-over">
      <h2>Игра окончена!</h2>
      {winner && <p>{winner} выиграл(а)!</p>}
      {!winner && <p>Ничья!</p>}
      <p>
        <button onClick={onRestart}>Начать заново!</button>
      </p>
    </div>
  );
}
