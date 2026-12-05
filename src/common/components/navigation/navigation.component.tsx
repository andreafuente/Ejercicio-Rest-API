import React from 'react';
import { NavLink } from 'react-router-dom';
import { linkRoutes } from '../../../core/router/routes';
import * as classes from './navigation.styles';

export const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main navigation">
      <ul className={classes.navigation}>
        <li>
          <NavLink
            to={linkRoutes.characterCollection}
            className={classes.link}
          >
            Personajes
          </NavLink>
        </li>

        <li>
          <NavLink
            to={linkRoutes.locationCollection}
            className={classes.link}
          >
            Ubicaciones
          </NavLink>
        </li>

        <li>
          <NavLink
            to={linkRoutes.episodeCollection}
            className={classes.link}
          >
            Episodios
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};