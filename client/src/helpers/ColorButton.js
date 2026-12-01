import React from 'react';
import { Button } from '@mui/material';

export default function ColorButton({ color, ...props }) {
	return (
		<Button
			{...props}
			color='inherit'
			sx={{
				backgroundColor: color?.[800],
				'&:hover': {
					backgroundColor: color?.[900],
				},
			}}
		></Button>
	);
}