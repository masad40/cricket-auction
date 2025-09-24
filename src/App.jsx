import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import Navbar from "./components/Navbar/Navbar";
import { Suspense, useState } from "react";
import Subscribe from "./components/subscribe/Subscribe";
import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";






const fetchPlayers = async () => {
  const res = await fetch("/players.json")
  return res.json()
}

const playerPromise = fetchPlayers()

function App() {
  const [toggle,setToggle]= useState(true)
  const [availableBalance, setAvailableBalance]=useState(5000000)
  const [purchasedPlayers, setPurchasedPlayers]=useState([])
  // console.log(purchasedPlayers)

  const removePlayer =(p) =>{
    const filteredData = purchasedPlayers.filter(ply=>ply.id!==p.id)
    setPurchasedPlayers(filteredData)
    setAvailableBalance(availableBalance + parseInt(p.price))
  }
  
  return (

    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <Hero></Hero>

    <div className="max-w-[1200px] mx-auto p-1 flex justify-between items-center mt-5">
      <div className="">
        <p className="font-bold text-[1rem] md:text-[28px]">{
          toggle===true?"Available Players":`Selected Player (${purchasedPlayers.length}/6)`

          }</p>
      </div>
      <div className="flex ">
        <button onClick={()=>setToggle(true)} className={`${toggle===true?"bg-[#E7FE29]":""} font-bold btn`}>Available</button>
        <button onClick={()=>setToggle(false)} className={`${toggle===false?"bg-[#E7FE29]":""} font-bold btn`}>Selected ({purchasedPlayers.length})</button>
        </div>
    </div>

    {
      toggle === true?
      <Suspense fallback={<div className="max-w-[1200px] mt-50 mx-auto flex justify-center items-center" > <span className="loading loading-spinner  text-black h-20 w-20"></span> </div>}>
        <AvailablePlayers setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers={purchasedPlayers} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise} ></AvailablePlayers>
      </Suspense>:<SelectedPlayers purchasedPlayers={purchasedPlayers} removePlayer={removePlayer} ></SelectedPlayers>
    }

    <Subscribe></Subscribe>
    <Footer></Footer>

    </>
  );
}

export default App;
