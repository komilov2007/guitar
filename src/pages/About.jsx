import { memo } from 'react';
import AboutCard from '../sections/AboutCard';
import ServicesInstruments from '../sections/ServicesInstruments';

const About = () => {
  return (
    <div>
      <AboutCard />
      <ServicesInstruments />
    </div>
  );
};

export default memo(About);
