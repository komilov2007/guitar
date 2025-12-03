import { memo } from 'react';
import ServicesTavar from '../sections/ServicesTavar';
import ServicesInstruments from '../sections/ServicesInstruments';

const Services = () => {
  return (
    <div>
      <ServicesTavar />
      <ServicesInstruments />
    </div>
  );
};

export default memo(Services);
