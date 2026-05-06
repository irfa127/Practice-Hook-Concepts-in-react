// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const About = () => {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     fetch(`https://fakestoreapi.com/products/${id}`)
//       .then((res) => res.json())
//       .then((data) => setProduct(data))
//       .catch(() => setProduct(null));
//   }, [id]);

//   return (
//     <div>
//       <h1>About Page</h1>
//       {product ? (
//         <>
//           <h2>{product.title}</h2>
//           <p>Price: {product.price}</p>
//         </>
//       ) : (
//         <p>Loading or Product not found</p>
//       )}
//     </div>
//   );
// };

// export default About;

import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const About = () => {
  const name = useContext(UserContext);

  return <h1>Hello {name}</h1>;
};

export default About;