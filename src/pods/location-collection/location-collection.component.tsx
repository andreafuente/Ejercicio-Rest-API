import React from 'react';
import {
  Typography,
  CircularProgress,
  Pagination,
  Box,
  Alert,
} from '@mui/material';

import { Location } from './location-collection.vm';
import { LocationCard } from './components/location-card.component';
import * as classes from './location-collection.styles';

interface Props {
  locationCollection: Location[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const LocationCollectionComponent: React.FC<Props> = (props) => {
  const {
    locationCollection,
    loading,
    error,
    page,
    totalPages,
    onPageChange,
  } = props;

  return (
    <div className={classes.root}>
      <Typography variant="h4" component="h1">
       Ubicaciones Rick & Morty 
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress aria-label="Cargando ubicaciones" />
        </Box>
      )}

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <div className={classes.collection}>
          {locationCollection.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              onEdit={() => {}}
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
            aria-label="Paginación de la colección de ubicaciones"
          />
        </div>
      )}
    </div>
  );
};