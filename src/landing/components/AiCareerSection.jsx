import React from 'react';
import './AiCareerSection.css';
import aiImage from '../../assets/ai-career-2x.webp'; 
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

const AiCareerSection = () => {
  return (
    <section className="ai-career-wrapper">
      <div className="ai-career-container">
        
        {/* Left Content Side */}
        <div className="ai-content">
          <h2>
            Reimagine your career in the AI era
          </h2>
          <p className="ai-description">
            Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.
          </p>

          <div className="features-grid">
            <div className="feature-item">
              <div className="icon-box">
                {/* Sparkle Icon */}
                <AutoAwesomeIcon />
              </div>
              <span>Learn AI and more</span>
            </div>

            <div className="feature-item">
              <div className="icon-box">
                {/* Trophy Icon */}
                <EmojiEventsIcon />
              </div>
              <span>Prep for a certification</span>
            </div>

            <div className="feature-item">
              <div className="icon-box">
                {/* Screen/Practice Icon */}
                <QuestionAnswerIcon />
              </div>
              <span>Practice with AI coaching</span>
            </div>

            <div className="feature-item">
              <div className="icon-box">
                {/* Bulb/Advance Icon */}
                <EmojiObjectsIcon />
              </div>
              <span>Advance your career</span>
            </div>
          </div>

          <div className="cta-group">
            <button className="btn-white">Learn more</button>
            <span className="price-text">Starting at E£204.00/month</span>
          </div>
        </div>

        {/* Right Image Side */}
        <div className="ai-image-container">
          <img src={aiImage} alt="Career in AI" />
        </div>

      </div>
    </section>
  );
};

export default AiCareerSection;