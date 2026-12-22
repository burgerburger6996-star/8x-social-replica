import React, { useCallback, useEffect, useState } from 'react';
import { Header, Hero, Crossover, Footer } from './shared.jsx';
import BrandsPage from './Brands.jsx';
import CreatorsPage from './Creators.jsx';

function pageFromPath() {
  return window.location.pathname.includes('for-creators') ? 'creators' : 'brands';
}

export default function App() {
  const [page, setPage] = useState(pageFromPath);

  const navigate = useCallback((path) => {
    window.history.pushState({}, '', path);
    setPage(pageFromPath());
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onPop = () => { setPage(pageFromPath()); window.scrollTo(0, 0); };
    window.addEventListener('popstate', onPop);
    document.title = page === 'brands'
      ? '8x Social · Real people. Real reach.'
      : '8x Social for creators · You post. We pay.';
    return () => window.removeEventListener('popstate', onPop);
  }, [page]);

  return (
    <div className="site">
      <Header page={page} navigate={navigate} />
      <Hero page={page} navigate={navigate} />
      {page === 'brands' ? <BrandsPage /> : <CreatorsPage />}
      <Crossover page={page} navigate={navigate} />
      <Footer navigate={navigate} />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
