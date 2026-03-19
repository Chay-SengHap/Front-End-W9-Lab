function GameOver({playerHealth , monsterHealth}) {
  return (
    <>
      <section className="container">
        <h2>Game Over!</h2>
        {playerHealth <= 0 && <div>
            <h3>You lost!</h3>
            <h3>Monster won!</h3>
            </div>}
        {monsterHealth <= 0 && <div>
            <h3>You Won!</h3>
            <h3>Monster Lost!</h3>
            </div>}
        
        <button onClick={()=> window.location.reload()}>Start New Game</button>
      </section>
    </>
  );
}

export default GameOver;
