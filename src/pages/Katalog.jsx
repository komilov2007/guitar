import { memo } from 'react';
import HeroKatalog from '../sections/HeroKatalog';
import KatalogTavar from '../sections/KatalogTavar';
import KatalogUslugi from '../sections/KatalogUslugi';
import KatalogLavka from '../sections/KatalogLavka';

const Katalog = () => {
  return (
    <>
      <HeroKatalog />
      <KatalogTavar />
      <KatalogUslugi />
      <KatalogLavka />
    </>
  );
};

export default memo(Katalog);
