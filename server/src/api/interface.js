const express = require('express');
const { exec } = require('child_process');
const { getConfig, getRepoInfo } = require('../util');

const router = express.Router();

router.get('/cmd/:projectKey/:repoKey', (req, res) => {
  try {
    const config = getConfig();
    const { path } = getRepoInfo(req, config);
    const { consoleOpenCommand } = config.global;
    if (!consoleOpenCommand) {
      throw new Error('To use this feature, please provide the path to your console app of choice in config.json under global.consoleOpenCommand');
    }
    const cmd = consoleOpenCommand.replace(/\{0\}/g, path);
    exec(cmd, (err) => {
      if (err) {
        throw err;
      }
    });
    res.json({ severity: 0 });
  } catch (ex) {
    res.json({ severity: 7, message: 'Could not open cmd.', data: ex.toString() });
  }
});

module.exports = router;
