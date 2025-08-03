// Write your code here
import Slider from 'react-slick'

import PlanetItem from '../PlanetItem'
import './index.css'

const PlanetsSlider = props => {
  const {planetsList} = props
  const settings = {
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true, // Add this
    speed: 500, // Add smooth transition
    arrows: true,
  }
  return (
    <div className="slider-container1" data-testid="planets">
      <h1 className="planet">PLANETS</h1>
      <Slider {...settings}>
        {planetsList.map(eachData => (
          <PlanetItem key={eachData.id} eachData={eachData} />
        ))}
      </Slider>
    </div>
  )
}

export default PlanetsSlider
