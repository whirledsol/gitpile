import { useState, useEffect } from 'react';
import { CircularProgress, Box } from '@mui/material';
import Title from './helpers/Title';
import MessageDialog from './helpers/MessageDialog';
import ProjectList from './components/ProjectList';
import Project from './components/Project';
import EditConfig from './components/EditConfig';
import { requestConfig } from './util/requests';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppContext from './util/AppContext';


export default function App() {

  //state
  const [config, setConfig] = useState(null);
  const [message, setMessage] = useState(null);
  const {PUBLIC_URL} = process.env;

  //effects
  useEffect(() => {
    let active = true;
    console.log('Loading app...')
    requestConfig({ setMessage }).then(value => {
      if (active) {
        console.log('Loading config', value)
        setConfig(value);
      }
    })
    return () => { active = false; };
  }, []);

  //computed
  const contextValue = {
    setMessage,
    config
  };

  const backgroundStyle = {
    height:'100%',
    minHeight:'95vh',
    backgroundImage: `url(${PUBLIC_URL}/images/hero-glow.svg)`,
    backgroundRepeat: 'repeat',
    backgroundSize: '100%',
    backgroundAttachment: 'fixed',
    width: '100%'
  };

  //render
  return (
    <AppContext.Provider value={contextValue}>
      <HashRouter>
        <Title>gitpile</Title>
        <div style={backgroundStyle}>
          <MessageDialog {...message} open={message != null}/>
          {config == null ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
          ) : (
            <Routes>
              <Route path="/" element={<ProjectList />} />
              <Route path="project/:projectKey" element={<Project />}/>
              <Route path="edit" element={<EditConfig />}/>
              <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
          )}
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
}
