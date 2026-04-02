import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Resources from './pages/Resources';
import ResourceDetail from './pages/ResourceDetail';
import Tutorials from './pages/Tutorials';
import TutorialDetail from './pages/TutorialDetail';
import AdminPanel from './pages/AdminPanel';
import ResourceEditor from './pages/ResourceEditor';
import TutorialEditor from './pages/TutorialEditor';

function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resource/:id" element={<ResourceDetail />} />
            <Route path="/tutorials" element={<Tutorials />} />
            <Route path="/tutorial/:id" element={<TutorialDetail />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/add-resource" element={<ResourceEditor />} />
            <Route path="/admin/edit-resource/:id" element={<ResourceEditor />} />
            <Route path="/admin/add-tutorial" element={<TutorialEditor />} />
            <Route path="/admin/edit-tutorial/:id" element={<TutorialEditor />} />
          </Routes>
        </Layout>
      </DataProvider>
    </BrowserRouter>
  );
}

export default App;
