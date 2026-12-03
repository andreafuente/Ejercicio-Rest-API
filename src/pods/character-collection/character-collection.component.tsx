import * as React from 'react';
import { Character } from './character-collection.vm';
import { CharactersCard } from './components/character-card.component';
import * as classes from './character-collection.styles';

interface Props {
  characterCollection: Character[];
  onEdit: (id: number) => void;
  loading: boolean;
  error: string | null;
}

export const CharacterCollectionComponent: React.FunctionComponent<Props> = (
  props
) => {
  const { characterCollection, onEdit, loading, error } = props;

  return (
    <div className={classes.root}>
      <h1>Rick &amp; Morty Characters</h1>

      {loading && <p role="status">Loading characters...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <ul className={classes.list}>
          {characterCollection.map((character) => (
            <li key={character.id}>
              <CharactersCard
                characters={character}
                onEdit={onEdit}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};        
