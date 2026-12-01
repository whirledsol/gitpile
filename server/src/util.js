const fs = require('fs');
const path = require('path');



const getConfig = () => {
  const { CONFIG_PATH } = process.env;
  console.log('getConfig',global.appRoot,CONFIG_PATH);
  const FULL_CONFIG_PATH = path.join(global.appRoot, CONFIG_PATH);
  const config = JSON.parse(fs.readFileSync(FULL_CONFIG_PATH, 'utf8'));
  return config;
};
const getRepoInfo = (req, config = null) => {
  config = config ?? getConfig();
  const { projectKey, repoKey } = req.params;
  const project = config.projects[projectKey];
  return project[repoKey];
};
const orderBy = (list, itemFunc, desc = false) => {
  const sortFunc = (a, b) => {
    const aVal = itemFunc(a);
    const bVal = itemFunc(b);
    const pos = (aVal > bVal) ? 1 : -1;
    return desc ? -pos : pos;
  };
  list.sort(sortFunc);
  return list;
};

module.exports = {
  getConfig,
  getRepoInfo,
  orderBy
};
