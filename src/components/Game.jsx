import React, { useState } from "react";
import Entity  from "./Entity.jsx";
import GameOver from "./GameOver.jsx";
import BattleLog from "./BattleLog.jsx";
import { use } from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
    const [playerHealth , setPlayerHealth] = useState(100);
    const [monsterHealth , setMonsterHealth] = useState(100);
    const [specialAttack , setSpecialAttack] = useState(0)
    const [logMessage , setLogMessage] = useState([])

    
    
  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  function attack(){
    const attackByPlayer = getRandomValue(5 ,12)
    const attackbyMonster = getRandomValue(5, 12)


    setPlayerHealth((prev) => prev - attackbyMonster)
    setMonsterHealth(prev => prev - attackByPlayer)
    setSpecialAttack(specialAttack+1)
    setLogMessage(prev => [
      createLogAttack(true , attackbyMonster),
      createLogAttack(false ,attackByPlayer) ,
      ...prev
    ])
   

    

  }
  function heal(){
    const playerHeal = getRandomValue(8 ,15)
    const attackbyMonster = getRandomValue(5, 12)
    
    setPlayerHealth((prev) => prev + playerHeal)
    setPlayerHealth(prev => prev - attackbyMonster)
    setSpecialAttack(specialAttack+1)

    setLogMessage(prev => [
      createLogHeal(playerHeal),
      createLogAttack(false ,attackbyMonster) ,
      ...prev
    ])
   

    

  }
  function killMySelf(){
    setPlayerHealth(prev => prev -prev);
  }


  function specialattack() {
  // only allow every 3 turns
    if (specialAttack % 3 !== 0) return;

    const attackByPlayer = getRandomValue(5, 12) * 2;
    const attackbyMonster = getRandomValue(5, 12);

    setPlayerHealth(prev => prev - attackbyMonster);
    setMonsterHealth(prev => prev - attackByPlayer);

    setSpecialAttack(prev => prev + 1);

    setLogMessage(prev => [
      createLogAttack(true, attackbyMonster),
      createLogAttack(false, attackByPlayer),
      ...prev
    ]);
}
  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
    <Entity name="Your Health" health={playerHealth}/>
    <Entity name="Monster" health={monsterHealth}/>
    {(playerHealth <= 0 || monsterHealth <=0)  ? <GameOver playerHealth={playerHealth} monsterHealth ={monsterHealth}/> : <section id="controls">
      <button onClick={attack}>ATTACK</button>
      <button onClick={specialattack} disabled={specialAttack%3 !== 0 || specialAttack === 0} >SPECIAL !</button>
      <button onClick={heal}>HEAL</button>
      <button onClick={killMySelf}>KILL YOURSELF</button>
    </section>}

    

    <BattleLog logs={logMessage}/>

  
  </>;
}

export default Game;
