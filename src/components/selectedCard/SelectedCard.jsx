import React from "react";

import deleteIcon from "../../assets/icons8-delete-100.png"
const SelectedCard = ({player, removePlayer}) => {
    const handleRemove =()=>{
        removePlayer(player)
    }
  return (
    <div className="flex justify-between items-center shadow-sm border-1 border-gray-200 py-2 px-3 mt-3 rounded-lg">
      <div className="flex gap-2">
        <img
          src={player.player_image}
          alt=""
          className="h-[60px] w-[60px] rounded-box bg-gray-300 p-1"
        />

        <div className="">
          <h3 className="font-bold">{player.player_name}</h3>
          <p className="">{player.playing_role}</p>
        </div>
      </div>
      <div className="">
        <img
        onClick={handleRemove}
          src={deleteIcon}
          alt=""
          className="h-[40px] hover:bg-yellow-200 rounded-lg"
        />
      </div>
    </div>
  );
};

export default SelectedCard;
