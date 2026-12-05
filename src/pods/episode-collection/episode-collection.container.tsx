import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEpisodeCollection } from './episode-collection.hook';
import { EpisodeCollectionComponent } from './episode-collection.component';

export const EpisodeCollectionContainer = () => {
const {
  episodeCollection,
  loading,
  error,
  page,
  totalPages,
  setPage,
} = useEpisodeCollection();

  const navigate = useNavigate();




  return (
    <EpisodeCollectionComponent
      episodeCollection={episodeCollection}
    
      loading={loading}
      error={error}
      page={page}
      totalPages={totalPages}
      onPageChange={setPage}
    />
  );
};
