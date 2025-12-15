import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png"
import TitleCards from "../../components/TitleCards/TitleCards";
import Footer from "../../components/Footer/Footer";
import { useRef,useState } from "react";
import myvideo from "../../assets/myvideo.mp4";

const Home = () => {
  const videoRef = useRef(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);


  const handleMouseEnter = () => {
    const timer = setTimeout(() => {
      videoRef.current.style.opacity = "1";
      videoRef.current.play();
    }, 1000); //  Delay before playing
    setHoverTimeout(timer);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout);
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    videoRef.current.style.opacity = "0";
  };
  
  return (
    <div className="home">
      <Navbar />
      <div className="hero"  onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}>

        <img src={hero_banner} alt="" className="banner-img" />
        <video ref={videoRef} className="banner-video" muted loop playsInline>
          <source src={myvideo} type="video/mp4" />
        </video>

        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Küçük yaşta başının çaresine bakmayı öğrenen ve çok  çalışarak iş
            dünyasında önemli bir konuma gelen Emir, bir gün sokak şarkıcısı bir
            kızla karşılaşır ve hayatı değişir.
          </p>

          <div className="hero-btns">
            <button className="btn"> <img src={play_icon} alt="" />Play </button>
            <button className="btn dark-btn"> <img src={info_icon} alt="" />More Info</button>
          </div>

         
        </div>
        
      </div>
     
      <div className="more-cards">
      <TitleCards/>
        <TitleCards title={"Netflix'te Popüler"} category={"top_rated"}/>
        <TitleCards title={"Kemal, İzlemeye Devam Et"} category={"popular"}/>
        <TitleCards title={"Gündemdekiler"} category={"upcoming"}/>
        <TitleCards title={"Netflix Orijinal İçerikleri"} category={"top_rated"} />
        <TitleCards title={"Türkiye'de Bugünün Top 10 Listesi"}  category={"now_playing"}/>
        <TitleCards title={"Yeniden İzle"} category={"popular"}/>
        <TitleCards title={"Listem"} category={"upcoming"}/>

      </div>

      <Footer/>
    </div>
  );
};

export default Home;
