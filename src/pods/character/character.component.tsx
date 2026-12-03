import * as React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from '@mui/material';
import { Character } from './character.vm';

interface Props {
  character: Character | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
}

export const CharacterComponent: React.FunctionComponent<Props> = (
  props
) => {
  const { character, loading, error, onBack } = props;

  return (
    <Box>
      <Button onClick={onBack}>
        Back to characters
      </Button>

      {loading && (
        <p role="status">Loading character...</p>
      )}

      {error && (
        <p role="alert">{error}</p>
      )}

      {!loading && !error && character && (
        <Card sx={{ maxWidth: 600, margin: '2rem auto' }}>
          <CardMedia
            component="img"
            image={character.image}
            alt=""
          />

          <CardContent>
            <Typography variant="h4" component="h1">
              {character.name}
            </Typography>

            <Typography>
              Status: {character.status}
            </Typography>

            <Typography>
              Species: {character.species}
            </Typography>

            <Typography>
              Type: {character.type || 'Not specified'}
            </Typography>

            <Typography>
              Gender: {character.gender}
            </Typography>

            <Typography>
              Origin: {character.origin}
            </Typography>

            <Typography>
              Location: {character.location}
            </Typography>

            <Typography>
              Number of episodes: {character.episode.length}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};