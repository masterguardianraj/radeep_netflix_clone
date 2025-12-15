import  { useEffect, useRef,useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import {Link} from 'react-router-dom'
import logo from '../../assets/logo.png'





const TitleCards = ({title, category}) => {
  const [apiData,setApiData]=useState([]);
const  cardsRef = useRef();


  const handlewheel = (event) => {
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNjgzY2RmNmJhMzk1MTZkMzk2N2Q1ODBiYWY4NTMwOCIsIm5iZiI6MTc2MjkyODE3Mi44NzIsInN1YiI6IjY5MTQyNjJjMjc2OGE5OGU2MmMwNmQwNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.sHFgJ_neam0jLlzQwk7NBHYuE0u-Kb_MJWJywR_-yOM'
  }
};

useEffect(() => {
  
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));
  cardsRef.current.addEventListener("wheel", handlewheel);

},[])

  // Check if this is Netflix Orijinal İçerikleri section
  const isNetflixOriginal = title === "Netflix Orijinal İçerikleri";
  
  // Check if this is Top 10 List section
  const isTop10List = title === "Türkiye'de Bugünün Top 10 Listesi";

  // Determine if it's a film or series based on the title
  const getCategoryLabel = (title) => {
    if (title && title.toLowerCase().includes('orijinal')) {
      return 'DİZİ'; // Default to series for Netflix Originals
    }
    return 'FİLM';
  }

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
          if (isTop10List) {
            // Top 10 List card style with ranking number
            const rank = index + 1;
            return  <Link to={`/player/${card.id}`} className='card top10-list-card' key ={index}>
              <div className="top10-card-container">
                {/* Left div with black background and ranking number */}
                <div className="top10-rank-container">
                  <div className="rank-number">{rank}</div>
                </div>
                
                {/* Right div with movie image */}
                <div className="top10-image-container">
                  <img src={'https://image.tmdb.org/t/p/original'+card.backdrop_path} alt={card.original_title} />
                  <div className="card-gradient-overlay"></div>
                  {/* Title Overlay */}
                  <div className="card-title-overlay">
                    <h3>{card.original_title}</h3>
                  </div>
                </div>
              </div>
            </Link>
          } else if (isNetflixOriginal) {
            // Netflix-style card with overlays
            const categoryLabel = getCategoryLabel(title);
            const isTop10 = index < 2; // Show TOP 10 badge for first 2 items
            return  <Link to={`/player/${card.id}`} className='card netflix-original-card' key ={index}>
              <div className="card-image-wrapper">
                <img src={'https://image.tmdb.org/t/p/original'+card.backdrop_path} alt={card.original_title} />
                <div className="card-gradient-overlay"></div>
                
                {/* TOP 10 Badge */}
                {isTop10 && (
                  <div className="top10-badge">
                    <span>TOP 10</span>
                  </div>
                )}
                
                {/* Netflix Logo and Category Label */}
                <div className="card-branding">
                  <img src={logo} alt="Netflix" className="netflix-logo" />
                  <span className="category-label">{categoryLabel}</span>
                </div>
                
                {/* Title Overlay */}
                <div className="card-title-overlay">
                  <h3>{card.original_title}</h3>
                </div>
              </div>
            </Link>
          } else {
            // Original simple card style
            return  <Link to={`/player/${card.id}`} className='card' key ={index}>
              <img src={'https://image.tmdb.org/t/p/original'+card.backdrop_path} alt={card.original_title} />
              <p>{card.original_title}</p>
            </Link>
          }
        })}
      </div>
    </div>
  )
}

export default TitleCards