import React, { useState, useEffect } from 'react';
import { Card, Box, Typography, Grid, Divider, Icon, Button, Link, Popover, Tooltip, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { amber, blue, pink } from '@mui/material/colors';
import QuickStatusIcon from '../helpers/QuickStatusIcon';
import moment from 'moment';
import ColorButton from '../helpers/ColorButton';

export default function RepoView(props) {

	//props
	const {
		data,
		onUpdate,
		onConsole,
		onPull,
		onCommit
	} = props;

	const {
		repoKey,
		compareBranch,
		isGit,
		current,
		uncommitted,
		behind,
		ahead,
		files,
		diff,
		tracking,
		remote,
		message,
		hash,
		author_name,
		author_email,
		date,
		compare_behind,
		compare_ahead
	} = data;
	
	//state
	const [commitBtnEl, setCommitBtnEl] = useState(null);
	const [commitMessage, setCommitMessage] = useState('');
	const [statusView, setStatusView] = useState('current');


	//effects
	useEffect(_=>{
		//clear display stuff on status change
		setCommitBtnEl(null);
	},[date])

	//renders
	const TitleBox = _ => {
		return (<Grid container>
			<Grid size={{ xs: 6 }}><Link href={remote} target="_blank"><Typography variant="h5">{repoKey}</Typography></Link></Grid>
			<Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}>
				<Tooltip title={`Tracking: ${tracking || 'None'}`}><Typography variant="subtitle1" color='secondary'>{current}</Typography></Tooltip>
			</Grid>
		</Grid>)
	};


	const QuickStatusBox = _ => (<QuickStatusIcon data={data} />);


	const LatestBox = _ => (<Box>
		<Grid container>
			<Grid size={{ xs: 6 }}><Typography variant="overline">Last Commit</Typography></Grid>
			<Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography variant="subtitle2">{(hash ?? '').substring(0, 7)}</Typography></Grid>
		</Grid>

		<Box sx={{ borderLeft: 3, pl: 1, my: 1 }}>
			<Typography variant="body1">{message}</Typography>
		</Box>

		<Grid container>
			<Grid size={{ xs: 6 }}><Typography variant="subtitle2">{author_name}</Typography></Grid>
			<Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography variant="subtitle2">{author_email}</Typography></Grid>
			<Grid size={{ xs: 6 }}><Typography variant="subtitle2">{moment(date).format('dddd MM/DD/YYYY hh:mm a')}</Typography></Grid>
			<Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography variant="subtitle2">{moment(date).fromNow()}</Typography></Grid>
		</Grid>
	</Box>);

	const StatusToggle = _ => {
		if (compareBranch === current) {
			return null;
		}
		return (<ToggleButtonGroup
			value={statusView}
			exclusive
			onChange={(_, v) => { setStatusView(v) }}
			sx={{ width: '100%' }}
		>
			<ToggleButton value="current" ><Button sx={{ px: '9px', py: '2px' }}>{current}</Button></ToggleButton>
			<ToggleButton value="compare" ><Button sx={{ px: '9px', py: '2px' }}>{compareBranch}</Button></ToggleButton>
		</ToggleButtonGroup>
		);
	};

	const StatusBox = _ => {
		const behindDisplay = statusView === 'current' ? behind : compare_behind;
		const aheadDisplay = statusView === 'current' ? ahead : compare_ahead;

		return (<Box sx={{ display: 'flex' }}>
			<Box sx={{ textAlign: 'right' }}>
				<Typography variant="overline">Behind</Typography>
				<Typography variant="h5">{behindDisplay}</Typography>
			</Box>
			<Divider orientation="vertical" flexItem />
			<Box>
				<Typography variant="overline">Ahead</Typography>
				<Typography variant="h5">{aheadDisplay}</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'flex-end', mx: 1, py: 1 }}><Icon className="fas fa-plus" sx={{ fontSize: 12 }}></Icon></Box>
			<Box>
				<Typography variant="overline">Uncomitted</Typography>
				<Box sx={{ display: 'flex', alignItems: 'flex-end' }}><Typography variant="h5">{uncommitted}</Typography>&nbsp;files</Box>
			</Box>
		</Box>);
	};


	const ActionBox = _ => {
		const enablePull = (behind > 0);
		const enableCommit = (files ?? []).length > 0 && diff;
		return (<>
			<Box sx={{ my: 1 }}><Button fullWidth onClick={onUpdate} variant="contained" startIcon={<Icon className='fas fa-sync' />}>Update</Button></Box>
			<Box sx={{ my: 1 }}><ColorButton fullWidth onClick={onConsole} variant="contained" color={blue} startIcon={<Icon className='fas fa-terminal' />}>Open Console</ColorButton></Box>
			<Box sx={{ my: 1 }}><ColorButton disabled={!enablePull} fullWidth onClick={onPull} variant="contained" color={amber} startIcon={<Icon className='fas fa-arrow-alt-circle-down' />}>Pull &amp; Merge</ColorButton></Box>
			<Box sx={{ my: 1 }}><ColorButton disabled={!enableCommit} fullWidth onClick={e => (enableCommit && setCommitBtnEl(e.currentTarget))} variant="contained" color={pink} startIcon={<Icon className='fas fa-arrow-alt-circle-up' />}>Commit &amp; Push</ColorButton></Box>
		</>);
	};

	const CommitPopover = _ => {
		if (!diff) return null;
		const displayCount = 10;
		const diffList = diff.slice(0, displayCount);
		const overflowCount = diff.length - displayCount;
		return (
			<Popover
				id='commit-popover'
				open={Boolean(commitBtnEl)}
				anchorEl={commitBtnEl}
				onClose={_ => setCommitBtnEl(null)}
				anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
				transformOrigin={{ vertical: 'top', horizontal: 'right' }}
			>
				<Box sx={{ p: 3 }}>
					<Typography variant='overline'>File Changes Uncommitted</Typography>
					<Box sx={{ pl: 2 }}>
						{diffList.map(item => (
							<Typography key={item.file} variant="body1">{item.file} ({item.changes} {item.binary ? 'kb' : 'lines'})</Typography>
						))}
						{overflowCount > 0 && <Typography variant='caption'>+ {overflowCount} file{overflowCount > 1 ? 's' : ''}</Typography>}
					</Box>
					<textarea value={commitMessage} onChange={e => setCommitMessage(e.target.value)} style={{ margin: '1rem 0', width: '100%' }} placeholder='Commit Message'></textarea>
					<Button fullWidth variant="contained" color="primary" startIcon={<Icon className='fas fa-arrow-alt-circle-up' />} onClick={_ => { onCommit(commitMessage) }}>Commit &amp; Push</Button>
				</Box>
			</Popover>
		);
	};
	return (
		<Card elevation={24}>
			<Grid container spacing={4}>
				<Grid size={{ md: 4, lg: 5 }}>
					{TitleBox()}
					{isGit && hash && LatestBox()}
				</Grid>
				<Grid size={{ md: 4, lg: 5 }} container sx={{ flexDirection: 'column', justifyContent: 'space-between' }}>
					{QuickStatusBox()}
					{isGit && (
						<Box sx={{ mt: 3 }}>
							<StatusToggle />
							<StatusBox />
						</Box>
					)}
				</Grid>
				{isGit && <Grid size={{ md: 4, lg: 2 }}>
					{ActionBox()}
					{CommitPopover()}
				</Grid>}
			</Grid>

		</Card>
	);
}