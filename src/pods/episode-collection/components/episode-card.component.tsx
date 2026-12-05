import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { Episode } from '../episode-collection.vm';
import * as classes from './episode-card.styles';

interface Props {
  episode: Episode;
}

export const EpisodeCard: React.FC<Props> = ({ episode }) => {
  return (
    <Card component="article" className={classes.card}>
      <CardContent>
        <Typography
          component="h2"
          variant="h6"
          className={classes.title}
        >
          {episode.name}
        </Typography>

        <div className={classes.information}>
          <Typography>
            Episodio: {episode.episode}
          </Typography>

          <Typography>
            Fecha de emisión: {episode.air_date}
          </Typography>

          <Typography>
            Personajes: {episode.characters.length}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};  