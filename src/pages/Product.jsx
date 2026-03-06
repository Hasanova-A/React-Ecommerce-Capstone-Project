import { useState } from 'react'
import SingleProduct from '../components/SingleProduct'
import { useSelector } from 'react-redux'




const Product = () => {

  const product = useSelector(p =>  p.product);
  const category = useSelector(p => p.category);


 
  const [selectedCategory, setSelectedCategory] = useState([])


  const checkboxOrganizer = (category) => {
    if (selectedCategory.includes(category)) {
      setSelectedCategory(selectedCategory.filter(c => c !== category))
    }
    else {
      setSelectedCategory([...selectedCategory, category]) // ... mene arrayi yox arrayin icindeki butun datalari getirir
      // selectedCategory => ["cat1", "cat2", "cat3"]
      // ...selectedCategory => "cat1", "cat2", "cat3"
    }
  };

  const filteredProducts = selectedCategory.length === 0
    ? product
    : product.filter(p => selectedCategory.includes(p.category));

  // selectedCategory = ["cat1", "cat5"]
  // products = 10 dene mehsul onlardan 2sinin categorysi cat1 di, 3 nunki cat5di
  //

  
  return (
    <div className='container mt-5'>
      <div className="row">
        <div className="col-2">
          {category && category.length > 0 ? (
            category.map((cat) => (      
              <div className="col-12" key={cat.id}>
                <label style={{ display: 'flex', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={selectedCategory.includes(cat.title)}
                    onChange={() => checkboxOrganizer(cat.title)}
                  />
                  <p>{cat.title}</p>
                </label>
              </div>
            ))
          ) : (
            <p>Kateqoriya</p>
          )}
        </div>

        <div className="col-10">
          <div className="row g-5">
            {filteredProducts.map(item => (
              <SingleProduct
                key={item.id}
                items={item}
                id={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
                oldPrice={item.oldPrice}
                rating={item.rating}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product