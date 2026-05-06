// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   return (
//     <div>
//       <h1>Home Page</h1>
//       {products.length === 0 ? (
//         <p>Loading...</p>
//       ) : (
//         products.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               border: "1px solid gray",
//               margin: "10px",
//               padding: "10px",
//             }}
//           >
//             <h2>{item.title}</h2>
//             <p>Price: {item.price}</p>
//             <button onClick={() => navigate(`/about/${item.id}`)}>
//               View Details
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Home;

import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Home = () => {
  const { name } = useContext(UserContext);

  return (
    <div>
      <h1>Home Page</h1>
      <h2>Name: {name}</h2>
    </div>
  );
};

export default Home;

