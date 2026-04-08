import React from 'react';

const PurchasedPlayers = ({player, removePlayer}) => {
    const handleRemove =() =>{
        removePlayer(player)
    }
    return (
        <div className='flex justify-between items-center border-1 border-gray-300 p-4 rounded-2xl mt-2'>
                <div className='flex gap-2'>
                    <img className='rounded-2xl h-[50px] w-[50px]' src={player.image} alt="" />
                    <div>
                        <h1>{player.name}</h1>
                        <p className='text-xs text-gray-600'>{player.role}</p>
                    </div>
                </div>
                <button onClick={handleRemove} className=''><img src="https://i.ibb.co.com/RkyzL7g9/Frame.png" alt="" /></button>
            </div>
    );
};

export default PurchasedPlayers;