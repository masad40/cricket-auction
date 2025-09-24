import React from "react";
import { use } from "react";

import PlayerCard from "../playerCard/PlayerCard";

const AvailablePlayers = ({ playerPromise,setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers }) => {
  const playerData = use(playerPromise);
  // console.log(playerData);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 justify-center items-center md:grid-cols-3 gap-5 mt-5 ">
      {playerData.map((player) =><PlayerCard key={player.id} setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)}
    </div>
  );
};

export default AvailablePlayers;
