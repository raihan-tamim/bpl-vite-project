import React, { useState } from 'react';
import profileImg from '../../assets/Group.png'
import flagImg from '../../assets/flag.png'
import { toast } from 'react-toastify';
const PlayerCard = ({player, availableBalance, setAvailableBalance, setPurchasedPlayer, purchasedPlayers }) => {
    const [isSelected, setIsSelected] = useState(false)

    const handleSelect = (player) =>{
        const price = player.price
        // const playerPrice = parseInt(price.split(",").join().split("USD").join())
        if(availableBalance<price){
            return toast('Insufficient balance')
        }
        if(purchasedPlayers.length===6){
            toast('6 player already added')
            return;
        }
        setIsSelected(true);
        setAvailableBalance(availableBalance - price);
        setPurchasedPlayer([...purchasedPlayers, player]);
        toast('Player purchased!!')
    }

    return (
        <div className="card bg-base-100  shadow-sm p-4">
                <figure>
                    <img className='w-full h-[300px] object-cover'
                        src={player.image}
                        alt="Shoes" />
                </figure>
                <div className="border-b-1 border-gray-400 pb-3">
                    <div className='flex my-4'>
                        <img src={profileImg} alt="" />
                        <h2 className="card-title ml-2">{player.name}</h2>
                    </div>
                    <div className='flex justify-between'>
                        <div className='flex items-center gap-2'>
                            <img className='h-[15px] w-[15px] ' src={flagImg} alt="" />
                            <p>{player.country}</p>
                        </div>
                        <button className='btn'>{player.role}</button>
                    </div>
                    
                </div>
                <div className='space-y-2'>
                    <div className='flex justify-between'>
                        <p className='font-bold'>Rating</p>
                        <p>{player.rating}</p>
                    </div>
                    <div className='flex justify-between'>
                        <p className='font-bold'>{player.batting_style}</p>
                        <p>{player.bowling_style}</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <p className='font-bold'>Price: ${player.price} USD</p>
                        <button disabled={isSelected} onClick={()=> {handleSelect(player)}} className="btn btn-primary">{isSelected? "Selected":"Choose player"}</button>
                    </div>
                    
                </div>
            </div>
                
    );
};

export default PlayerCard;