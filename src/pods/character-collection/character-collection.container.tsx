import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { linkRoutes } from '#core/router';
import { useCharacterCollection } from './character-collection.hook';
import { CharacterCollectionComponent } from './character-collection.component';

export const CharacterCollectionContainer = () => {
const {
  characterCollection,
  loading,
  error,
  page,
  totalPages,
  setPage,
  search,
  handleSearch,
  handleSubmitSearch,
} = useCharacterCollection();

  const navigate = useNavigate();


  const handleEdit = (id: number) => {
    navigate(linkRoutes.editCharacter(String(id)));
  };

  return (
    <CharacterCollectionComponent
      characterCollection={characterCollection}
      onEdit={handleEdit}
      loading={loading}
      error={error}
      page={page}
      totalPages={totalPages}
      onPageChange={setPage}
      search={search}
      onSearch={handleSearch}
      onSearchChange={handleSearch}
      onSubmitSearch={handleSubmitSearch}
    />
  );
};
