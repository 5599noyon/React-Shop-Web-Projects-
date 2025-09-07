import logo from "./assets/logo.png"
import search from "./assets/search.png"

import allProducts from "../public/productData.json"
import Card from "../component/Card";

const Products = [
  { title: 'Electronic', id: 1 },
  { title: 'Dress', id: 2 },
  { title: 'Beauty', id: 3 },
  { title: 'More...', id: 4 },
];


const App = () => {

  return (
    <>

      <div className="main">

        <div className="img1">
          <img src={logo}></img>
        </div>

        <div className="product_u">
          <ul>
            {
              Products.map((element) => {
                return <li key={element.id}>{element.title}</li>
              })
            }
          </ul>
        </div>

        <div className="sarch">
          <input type="search" name="search" id="search" placeholder="Search Your Product" />
          <img src={search} alt="search" />
        </div>

      </div>

      <div className="element_1">
        <ul>
          {allProducts.products.map(element => <Card key={element.id} product={element} />)}
        </ul>
      </div>

    </>
  );
}

export default App;