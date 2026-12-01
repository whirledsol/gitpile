import React from 'react';
import { Box, Typography, Icon, Dialog } from '@mui/material';
import { faces, severityColors } from '../util/severity';

export default function MessageDialog(props) {
  const { open, severity, message, data, handleClose } = props;

  const faceClass = (severity in faces) ? faces[severity] : faces[10];
  const colorClass = (severity in severityColors) ? severityColors[severity] : severityColors[10];
  return (
    <Dialog onClose={handleClose} open={open}>
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Icon color={colorClass} className={`fas ${faceClass}`} sx={{ fontSize: 75, mb: '0.5rem' }}></Icon>
        <Typography variant="h4" color={colorClass}>{message}</Typography>
        <p>{data}</p>
      </Box>
    </Dialog>
  );
}