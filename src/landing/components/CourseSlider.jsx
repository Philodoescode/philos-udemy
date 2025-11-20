import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import promptEngineeringImage from '../../assets/prompt-engineering.png';
import LLMS from '../../assets/llms.png';
import MSexcel from '../../assets/microsoft-excel.png';
import generateiveAI from '../../assets/generative-ai.png';
import ITCertification from '../../assets/certifications.png';
import DataScience from '../../assets/data-science.png';
import ChatGPT from '../../assets/chat-gpt.png';

const slides = [
  {
    id: 1,
    title: 'IT Certifications',
    image: ITCertification,
  },
    {
    id: 2,
    title: 'Generative AI',
    image: generateiveAI,
    },
    {
    id: 3,
    title: 'Microsoft Excel',
    image: MSexcel,
    },
    {
    id: 4,
    title: 'Prompt Engineering',
    image: promptEngineeringImage,
    },
    {
    id: 5,
    title: 'Large Language Models',
    image: LLMS,
    },
    {
    id: 6,
    title: 'Data Science',
    image: DataScience,
    },
    {
    id: 7,
    title: 'ChatGPT',
    image: ChatGPT,
    },
];

export default function CourseSlider() {
  return (
    <div style={{ padding: '20px' }}>
        <h2>Learn essential career and life skills</h2>
        <p>Udemy helps you build in-demand skills fast and advance your career in a changing job market.</p>
        <Splide
          options={{
            perPage: 3,
            gap: '20px',
            pagination: false,
            breakpoints: {
              768: {
                perPage: 4,
              },
            },
          }}
        >
            {slides.map((slide) => (
            <SplideSlide key={slide.id}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <img src={slide.image} alt={slide.title} style={{ width: '100%', borderRadius: '8px' }} />
                    <h3 style={{ marginTop: '10px' }}>{slide.title}</h3>
                </div>
            </SplideSlide>
            ))}
        </Splide>
    </div>
  );
}