import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { CharacterDetails } from './components/CharacterDetails/CharacterDetails';
import { Layout } from './components/Layout/Layout';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { CharactersPage } from './pages/CharactersPage/CharactersPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
          <Route path="/characters" element={<CharactersPage />}>
            <Route path=":id" element={<CharacterDetails />} />
          </Route>
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
