import React from 'react';
import { portfolioData } from './data/portfolioData';
import Layout from './components/Layout';
import Sections from './components/Sections';

function App() {
  return (
    <Layout data={portfolioData}>
      <Sections data={portfolioData} />
    </Layout>
  );
}

export default App;
