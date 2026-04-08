import React from 'react';
import PurchasedPlayers from '../PurchasedPlayers/PurchasedPlayers';

const SelectedPlayers = ({purchasedPlayers, removePlayer}) => {
    console.log(purchasedPlayers)
    return (
        <div className='max-w-[1200px] mx-auto'>
            {
                purchasedPlayers.map(player=><PurchasedPlayers 
                player={player}
            removePlayer={removePlayer}
                ></PurchasedPlayers>)
            }
        </div>
    );
};

export default SelectedPlayers;