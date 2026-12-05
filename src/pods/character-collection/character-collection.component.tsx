import * as React from 'react';
import { Pagination, Box, TextField, Button } from '@mui/material';
import { Character } from './character-collection.vm';
import { CharactersCard } from './components/character-card.component';
import * as classes from './character-collection.styles';

interface Props {
  characterCollection: Character[];
  onEdit: (id: number) => void;
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  search: string;
  onSearch: (value: string) => void;
  onSearchChange: (value: string) => void;
  onSubmitSearch: () => void;
}

export const CharacterCollectionComponent: React.FunctionComponent<Props> = (
  props
) => {
  const {
    characterCollection,
    onEdit,
    loading,
    error,
    page,
    totalPages,
    onPageChange,
    search,
    onSearch,
    onSearchChange,
    onSubmitSearch,
  } = props;

  return (
    <div className={classes.root}>
      <h1>Rick &amp; Morty Characters</h1>
      <Box
  component="form"
  role="search"
  aria-label="Character search"
  onSubmit={(event) => {
    event.preventDefault();
    onSubmitSearch();
  }}
  sx={{
    display: 'flex',
    gap: 2,
    marginBottom: 3,
    marginTop: 2,
  }}
>
  <TextField
    id="character-search"
    name="character-search"
    label="Buscar por nombre"
    type="search"
    value={search}
    onChange={(event) => onSearchChange(event.target.value)}
    fullWidth
  />

  <Button type="submit" variant="contained">
    Buscar
  </Button>
</Box>

      {loading && <p role="status">Loading characters...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <ul className={classes.list}>
          {characterCollection.map((character) => (
            <li key={character.id}>
              <CharactersCard characters={character} onEdit={onEdit} />
            </li>
          ))}
        </ul>
      )}
      {!error && totalPages > 1 && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '2rem',
            marginBottom: '2rem',
          }}
        >
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            color="primary"
            showFirstButton
            showLastButton
            aria-label="Paginación de la colección de personajes"
          />
        </Box>
      )}
    </div>
  );
};
