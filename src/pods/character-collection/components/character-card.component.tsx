import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Character} from '../character-collection.vm';
import * as classes from './character-card.styles';

interface Props {
  characters: Character;
  onEdit: (id: number) => void;
}

export const CharactersCard: React.FunctionComponent<Props> = (props) => {
  const { characters, onEdit, } = props;

  return (
    <Card>
      <CardHeader
        avatar={<Avatar aria-label="Characters">{characters.status}</Avatar>}
        title={characters.name}
        subheader={characters.species}
      />
      <CardContent>
        <div className={classes.content}>
          <CardMedia
            image={characters.image}
            title={characters.name}
            style={{ height: 0, paddingTop: '56.25%' }}
          />
          <Typography variant="subtitle1" gutterBottom>
            {characters.gender}
          </Typography>
        </div>
      </CardContent>
      <CardActions>
        <IconButton onClick={() => onEdit(characters.id)} sx={{
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
    textTransform: 'none',
    fontSize: '16px',
    fontWeight: 600,
    padding: '8px 20px',
    '&:hover': {
      backgroundColor: '#125699',
    },
  }}>
          <EditIcon  /> View details
        </IconButton>
      </CardActions>
    </Card>
  );
};
