import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Location } from '../location-collection.vm';
import * as classes from './location-card.styles';

interface Props {
  location: Location;
  onEdit: (id: number) => void;
}

export const LocationCard: React.FunctionComponent<Props> = (props) => {
  const { location} = props;

  return (
  <Card component="article" className={classes.card}>
      <CardContent>
        <Typography variant="h6" component="h2" className={classes.title}>
          {location.name}
        </Typography>

        <div className={classes.information}>
          <Typography>
            Type: {location.type}
          </Typography>

        <Typography>
          Dimension: {location.dimension}
        </Typography>

          <Typography>
            Residents: {location.residentsCount}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};
