import { TypeAnimation } from 'react-type-animation';

const TextEffect = () => {
  return (
    <TypeAnimation
      sequence={[
        // Same substring at the start will only be typed out once, initially
        'Frontend Developer',
        1500, // wait 1s before replacing "Mice" with "Hamsters"
        'Backend Developer',
        1500,
        'Data Science',
        1000,
        'Machine Learning',
        1000,
        'Deep Learning',
        1000
      ]}
      
      speed={50}
      className='text-[2rem] md:text-[2rem] text-[#55e6a5] font-bold uppercase'
      repeat={Infinity}
    />
  );
};

export default TextEffect;