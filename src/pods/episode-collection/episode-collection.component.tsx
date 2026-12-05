import React from 'react';
import {
  Typography,
  CircularProgress,
  Pagination,
  Box,
  Alert,
} from '@mui/material';

import { Episode } from './episode-collection.vm';
import { EpisodeCard } from './components/episode-card.component';
import * as classes from './episode-collection.styles';

interface Props {
  episodeCollection: Episode[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const EpisodeCollectionComponent: React.FC<Props> = (props) => {
  const { episodeCollection, loading, error, page, totalPages, onPageChange } =
    props;

  return (
    <div className={classes.root}>
      <Typography variant="h4" component="h1">
        Episodios Rick & Morty
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress aria-label="Cargando episodios" />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <div className={classes.collection}>
          {episodeCollection.map((episode) => (
            <EpisodeCard
              key={episode.id}
              episode={episode}
            />
          ))}
        </div>
      )}

      {!error && totalPages > 1 && (
        <div className={classes.pagination}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            color="primary"
            showFirstButton
            showLastButton
            aria-label="Paginación de la colección de episodios"
          />
        </div>
      )}
    </div>
  );
};
