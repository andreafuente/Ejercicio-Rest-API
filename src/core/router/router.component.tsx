import React from 'react';
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { switchRoutes } from './routes';

import {
  CharacterCollectionScene,
  CharacterScene,
  LocationCollectionScene,
  EpisodeCollectionScene,
} from '#scenes';

export const RouterComponent: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route
          path={switchRoutes.characterCollection}
          element={<CharacterCollectionScene />}
        />

        <Route
          path={switchRoutes.editCharacter}
          element={<CharacterScene />}
        />

        <Route
          path={switchRoutes.locationCollection}
          element={<LocationCollectionScene />}
        />

        <Route
          path={switchRoutes.episodeCollection}
          element={<EpisodeCollectionScene />}
        />

        <Route
          path={switchRoutes.root}
          element={
            <Navigate
              to={switchRoutes.characterCollection}
              replace
            />
          }
        />
      </Routes>
    </HashRouter>
  );
};