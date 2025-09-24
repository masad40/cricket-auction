import React, { useState } from "react";
import userLogo from "../../assets/user-1.png";
import flag from "../../assets/report-1.png";

const PlayerCard = ({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const [isSelected, setSelected] = useState(false);

  const handleSelected = (playerData) => {
    if (availableBalance < playerData.price) {
      alert("You do not have enough balance!!!");
     return
    }
    if (purchasedPlayers.length === 6) {
      alert("Six players already selected!!");
      return
    }

    setSelected(true);
    setAvailableBalance(availableBalance - playerData.price);
    setPurchasedPlayers([...purchasedPlayers, playerData]);
  };

  return (
    <div className="card bg-base-100  shadow-sm">
      <figure>
        <img
          className="h-[300px]  p-1 rounded-lg shadow-sm"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body ">
        <h2 className="card-title">
          <img className="h-[20px] w-[20px]" src={userLogo} alt="" />{" "}
          {player.player_name}
        </h2>
        <div className="flex justify-between items-center border-b border-b-gray-300 pb-5 pt-2">
          <p className="flex gap-1 items-center ">
            <img className="h-[15px] w-[15px]" src={flag} alt="" />{" "}
            {player.player_country}
          </p>
          <h3 className="bg-gray-100 py-1 px-3 rounded-md text-center">
            {player.playing_role}
          </h3>
        </div>
        <h3 className="font-bold text-[18px]">Rating {player.rating} </h3>
        <div className="flex justify-between">
          <h4 className="font-semibold text-[1rem]">{player.bating_style}</h4>
          <h4 className="font-semibold text-[1rem]">{player.bowling_style}</h4>
        </div>

        <div className="card-actions items-center justify-end mt-2">
          <p className="font-bold text-[1rem]">
            Price: <span>{player.price} USD</span>
          </p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn "
          >
            {isSelected === true ? "Selected" : "Choose player"}
          </button>
        </div>
      </div>
    </div>
    
  );
};

export default PlayerCard;
