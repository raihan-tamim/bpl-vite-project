
import { Suspense, useState } from 'react'
import './App.css'
 import { ToastContainer } from 'react-toastify';
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import Navbar from './Components/NavBar/Navbar'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'

const fetchPlayers = async () => {
  const res = await fetch('/players.json')
  return res.json();
}
const playerPromise = fetchPlayers()


function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(800000);
  const [purchasedPlayers, setPurchasedPlayer] = useState([])
  // console.log(purchasedPlayers)

  const removePlayer = (p) => {
    console.log(p)
    const filterData = purchasedPlayers.filter(ply => ply.id !== p.id);
    setPurchasedPlayer(filterData);
    setAvailableBalance(availableBalance+p.price);
  }

  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className='max-w-[1200px] mx-auto flex justify-between items-center my-4'>
        <h1 className='text-2xl font-bold'>{
          toggle === true ? "Available Players" : `Selected Players (${purchasedPlayers.length}/6)`
        }</h1>
        <div className=''>
          <button onClick={() => setToggle(true)} className={`border-1 py-3 px-4 border-gray-300 border-r-0 rounded-l-2xl  ${toggle === true ? "bg-lime-300 font-bold" : ""}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`border-1 py-3 px-4 border-gray-300 border-l-0 rounded-r-2xl ${toggle === false ? "bg-lime-300 font-bold" : ""}`}>Selected <span>({purchasedPlayers.length})</span></button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback={<span className="loading loading-dots loading-xl "></span>}>
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers} setPurchasedPlayer={setPurchasedPlayer}
            availableBalance={availableBalance} setAvailableBalance={setAvailableBalance}
            playerPromise={playerPromise}></AvailablePlayers></Suspense> : <SelectedPlayers
              purchasedPlayers={purchasedPlayers}
              removePlayer={removePlayer}
            ></SelectedPlayers>
      }

      <ToastContainer/>
    </>
  )
}

export default App
