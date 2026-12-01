const express = require('express');
const { simpleGit } = require('simple-git');

const router = express.Router();
const { asyncRoute } = require('../middlewares');
const { orderBy, getConfig, getRepoInfo } = require('../util');

router.get('/isGit/:projectKey/:repoKey', asyncRoute(async (req, res) => {
  try {
    const { path } = getRepoInfo(req);
    const git = simpleGit(path);
    const isGit = await git.checkIsRepo();
    res.json(isGit);
  } catch (ex) {
    res.json(false);
  }
}));

router.get('/status/:projectKey/:repoKey', asyncRoute(async (req, res) => {
  try {
    const config = getConfig();
    const {
      path, compareBranch, mainBranch, remote = 'origin'
    } = getRepoInfo(req, config);

    const git = simpleGit(path);

    await git.fetch();
    const status = await git.status();

    // get some more info
    status.diff = (await git.diffSummary()).files || [];
    status.diff.forEach((x) => x.changes = x.changes ?? (x.after - x.before) / 1000.0);
    status.diff = orderBy(status.diff, (x) => Math.abs(x.changes), true);

    // remote path
    status.remote = await git.raw(['remote', 'get-url', remote]);

    // comparebranch
    status.compareBranch = compareBranch ?? mainBranch ?? config.global.mainBranch ?? 'main';
    const compareBranchResults = await git.raw(['rev-list', '--left-right', '--count', `${status.current}...${remote}/${status.compareBranch}`]);
    const [compare_behind, compare_ahead] = compareBranchResults.replace('\n', '').split('\t');
    status.compare_behind = compare_behind;
    status.compare_ahead = compare_ahead;

    res.json(status);
  } catch (ex) {
    res.json({ severity: 7, message: 'Could not get status.', data: ex.toString() });
  }
}));

router.get('/log/:projectKey/:repoKey', asyncRoute(async (req, res) => {
  try {
    const { path } = getRepoInfo(req);
    const { limit = 1 } = req.query;

    const git = simpleGit(path);
    const logs = await git.log({ '--max-count': limit });
    res.json(logs);
  } catch (ex) {
    res.json({ severity: 7, message: 'Could not get log.', data: ex.toString() });
  }
}));

router.post('/pull/:projectKey/:repoKey', asyncRoute(async (req, res) => {
  try {
    const { path, remote = 'origin' } = getRepoInfo(req);

    const git = simpleGit(path);

    await git.fetch();

    const { current } = await git.status();
    await git.pull(remote, current);

    res.json({ severity: 0, message: `Completed pull from ${remote} ${current}.` });
  } catch (ex) {
    res.json({ severity: 7, message: 'Could not pull.', data: ex.toString() });
  }
}));

router.post('/commit/:projectKey/:repoKey', asyncRoute(async (req, res) => {
  const tasks = [];

  try {
    const { path, remote = 'origin' } = getRepoInfo(req);
    const { message } = req.body;

    if ((message ?? '').trim() === '') {
      throw new Error('message not supplied.');
    }
    const git = simpleGit(path);

    // check that we are tracking
    const { current, tracking } = await git.status();
    if (current && !tracking) {
      await git.raw(['branch', '--set-upstream-to', `${remote}/${current}`]);
      tasks.push('set-upstream-to');
    }

    // do the big 3 tasks
    await git.add('.');
    tasks.push('add');
    await git.commit(message);
    tasks.push('commit');
    await git.push();
    tasks.push('push');

    // return
    res.json({ severity: 0, message: `Completed ${tasks.join(', ')} to ${remote} ${current}.` });
  } catch (ex) {
    res.json({ severity: 7, message: `Completed ${(tasks.length ? `${tasks.join(', ')} only` : 'no tasks')} because of exception.`, data: ex.toString() });
  }
}));

module.exports = router;
