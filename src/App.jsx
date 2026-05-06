import React from 'react';
import { useContext } from 'react';
import { createContext } from 'react';
import { useState } from 'react';

const Favo_name = createContext()
const Data_name= createContext()
 

function Cream() {

  const favorite = useContext(Favo_name)
  console.log(Data_name)
  return <>
    <h1>
      Child-2 {favorite}
    </h1>

  </>
}



function Ice_cream() {

  return <>
    <h1>
      Child-1
    </h1>
    <Cream />

  </>
}




function Data(){
  const [customers, setCustomers] = useState([
    {
      id: "1",
      name: "john",
      email: "john@io.com",
    },
    {
      id: "2",
      name: "steve",
      email: "steve@io.com",
    },
    {
      id: "3",
      name: "alice",
      email: "alice@io.com",
    },
  ]);
 <Data_name.Provider  value={customers}>
   <App/>
 </Data_name.Provider>




}


const App = () => {

  const [favorite, setFavorite] = useState('Chocolate')
  return (

    <Favo_name.Provider  value={favorite}>
      <div>
        <h1>Parent</h1>
        <Ice_cream />
      </div>
    </Favo_name.Provider>
  );
}

export default App;
