// Write your code here
import './index.css'

const PlanetItem = props => {
  const {eachData} = props
  return (
    <div className="slider-container">
      <img src={eachData.imageUrl} alt={`planet ${eachData.name}`} className="image" />
      <h1 className="heading">{eachData.name}</h1>
      <p className="para">{eachData.description}</p>
    </div>
  )
}

export default PlanetItem
