import React, { useEffect, useRef, useState } from 'react'
import './TittleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'


const TittleCards = ({title, category}) => {

  const [apiData, setApiData] = useState([]);

  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNGFhYmZjNWJkYzZiN2JiODFkMmVlMzdkNTcyMDc5NyIsIm5iZiI6MTc1ODgwMzg3MS4zMDMsInN1YiI6IjY4ZDUzNzlmZDFmNTE0ZTI2ZDQwZDdmNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.BxOCe9yGxZz_B4zPUlerF3fWycoE4XG9n0ZtUKQ9ZaQ'
  }
};

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));
    cardsRef.current.addEventListener("wheel", handleWheel);
  }, [])

  return (
    <div className='tittle-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2> {/* if the title is available then show it otherwise show "Popular on Netflix" */}
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return  <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w780` + card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TittleCards