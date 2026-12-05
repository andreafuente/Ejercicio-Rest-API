import React from 'react';
import { Navigation } from '../common/components/navigation';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import * as classes from './app.layout.styles';

interface Props {
  children: React.ReactNode;
}

export const AppLayout: React.FC<Props> = (props) => {
  const { children } = props;

  return (
    <>
      <AppBar position="static" component= "header">
        <Toolbar component="nav"
          variant="dense"
          sx={{ justifyContent: 'center' }}
        >
          <Navigation />
        </Toolbar>
      </AppBar>
      <main className={classes.content}>{children}</main>
    </>
  );
};
