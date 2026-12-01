import React,{useContext} from 'react';
import { Container, Box, Grid, Typography, Link } from '@mui/material';
import { Link as RouterLink } from "react-router-dom";
import AppContext from '../util/AppContext';
import AnimatedCard from '../helpers/AnimatedCard';

export default function ProjectList() {

  const { config } = useContext(AppContext);

  return (
    <Box sx={{ py: 4 }}>
      <Container >
        <Grid container spacing={2}>
          {Object.keys(config.projects).map(key => {
            const numRepos = Object.keys(config.projects[key]).length;
            return (<Grid key={key} size={{ xs: 12, md: 4 }}>
              <Link component={RouterLink} to={`/project/${key}`} underline='none' sx={{ display: 'block' }}>
                <AnimatedCard>
                  <Box sx={{ mb: 8 }}><Typography variant="h4">{key}</Typography></Box>
                  <Box sx={{ textAlign: 'right' }}><Typography variant="h3">{numRepos} repo{numRepos === 1 ? '' : 's'}</Typography></Box>
                </AnimatedCard>
              </Link>
            </Grid>);
          })
          }
        </Grid>
      </Container>
    </Box>
  );
}