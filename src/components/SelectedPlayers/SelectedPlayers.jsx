import React from "react";
import SelectedCard from "../selectedCard/SelectedCard";


const SelectedPlayers = ({ removePlayer, purchasedPlayers }) => {
  
  return (
    <div className="max-w-[1200px] mx-auto ">
      {
        purchasedPlayers.map(player => <SelectedCard key={player.id} player={player} removePlayer={removePlayer} ></SelectedCard>)
      }
    </div>
  );
};

export default SelectedPlayers;
