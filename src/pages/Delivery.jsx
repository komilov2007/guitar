import { memo } from 'react';
import ServicesInstruments from '../sections/ServicesInstruments';
import KatalogTavar from '../sections/KatalogTavar';
import Terminal from '../sections/Terminal';

const Delivery = () => {
  return (
    <div>
      <Terminal />
      <ServicesInstruments />
      <KatalogTavar />
    </div>
  );
};

export default memo(Delivery);
