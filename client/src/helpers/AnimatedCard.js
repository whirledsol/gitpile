import React,{useState} from 'react';
import {Card } from '@mui/material';

export default function AnimatedCard(props) {
	const [hover,setHover] = useState(false);
	return (
		<Card
			{...props}
			sx={{ width: '100%', ...props.sx }}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
			raised={hover}
		/>
	);
}