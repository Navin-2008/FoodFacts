export default function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product

  const calories = nutriments?.['energy-kcal_100g']
  const protein = nutriments?.['proteins_100g']
  const carbs = nutriments?.['carbohydrates_100g']
  const fat = nutriments?.['fat_100g']

  return (
    <div className="food-card">
      {image_small_url ? (
        <img src={image_small_url} alt={product_name || 'product image'} />
      ) : (
        <div style={{ width:72, height:72, borderRadius:6, background:'#f0f0f5' }} />
      )}

      <div>
        <h2>{product_name || 'Unknown Product'}</h2>
        <p>{brands || 'Unknown Brand'}</p>

        <div className="nutrients">
          {calories !== undefined && <div className="nutrient">{Math.round(calories)} kcal</div>}
          {protein !== undefined && <div className="nutrient">{protein}g protein</div>}
          {carbs !== undefined && <div className="nutrient">{carbs}g carbs</div>}
          {fat !== undefined && <div className="nutrient">{fat}g fat</div>}
        </div>
      </div>
    </div>
  )
}
