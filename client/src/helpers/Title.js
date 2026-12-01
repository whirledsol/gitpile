import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Icon, Avatar, Box, Chip } from '@mui/material';
import { Link } from "react-router-dom";
import theme from "../util/theme";
import pkgFile from '../../package.json';
const { offwhite } = theme.palette.primary;
const HomeButton = _ => {
  const { PUBLIC_URL } = process.env;
  return (<Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: offwhite }}>
    <Avatar src={`${PUBLIC_URL}/images/logo.png`} sx={{ bgcolor: 'primary.offwhite', mr: '0.5rem', p: '0.5rem' }} />
    <Typography variant="h5" >
      gitpile
    </Typography>
  </Link>);
};

export default function Title(props) {

  const { version } = pkgFile;
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex' }}>
        <HomeButton />
        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
          <Link to="/edit" >
            <IconButton color="primary"><Icon className="fas fa-edit" /></IconButton>
          </Link>
          <Chip label={version} variant="outlined" />
        </Box>

      </Toolbar>
    </AppBar>
  );
}