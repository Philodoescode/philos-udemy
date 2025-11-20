import HeroImage from '../../assets/5ab81bd5-af55-4235-9f1e-07cdc7ce0b93.jpg';
import './Hero.css';
export default function Hero() {
  return (
    <div className="hero-container">
        
        <img src={HeroImage} alt="Hero" className="hero-image" />
        <div className="hero-content">
      <h1>Learn more, spend less — Black Friday Sale from E£279.99</h1>
      <p>Sitewide savings on thousands of courses. Ends Nov 28.</p>
        <button className="hero-button">Get Started</button>
    </div>
    </div>
  );
}