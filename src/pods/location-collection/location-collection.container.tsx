import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocationCollection } from './location-collection.hook';
import { LocationCollectionComponent } from './location-collection.component';

export const LocationCollectionContainer = () => {
const {
  locationCollection,
  loading,
  error,
  page,
  totalPages,
  setPage,
} = useLocationCollection();

  const navigate = useNavigate();




  return (
    <LocationCollectionComponent
      locationCollection={locationCollection}
    
      loading={loading}
      error={error}
      page={page}
      totalPages={totalPages}
      onPageChange={setPage}
    />
  );
};
