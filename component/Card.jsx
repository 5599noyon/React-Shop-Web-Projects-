import Shop from "../src/assets/shop-icon.png";
import mins from "../src/assets/mins.png";
import card from "../src/assets/card.png";
import { useState } from "react";

const Card = ({product}) => {
  const {title, category, description, thumbnail ,price} = product;

  const [count , setCount] = useState(0)
  const handleIncrement = () => {
    if (count>=10) {
      setCount(10)
    }
    else {
      setCount(count+1)
    }
    
  }
  const handleDecrement = () => {
    if (count<=0) {
      setCount(0)
    }
    else {
      setCount(count-1)
    }
    
  }

  return (
    <>
      <li>
            <div className="card">
              <div className="count">
                <img src={card} alt={card} />
                <h3> <span className={count>=10? "red" : "blue" }> {count} </span> </h3>
                <button onClick={handleDecrement}> <img src={mins} alt={mins} /> </button>
              </div>
              <h1> {title}: {price<=10 && <i>low price</i> } </h1>
              <h5> {category} </h5>
              <img src={thumbnail} alt= {thumbnail} />
              <p> {description} </p>
              <br />
              <p className="price"> {price} </p>
              <br />
              <button onClick={handleIncrement} >Add Card <img src={Shop} alt={Shop} /> </button>
            </div>
          </li>
    </>
  );
}

export default Card;