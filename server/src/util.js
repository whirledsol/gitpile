const fs = require('fs');
const path = require('path');



const getConfigPath = () => {
  //packaged electron app: config.json is copied to <app>/resources (outside the read-only asar)
  if (process.resourcesPath) {
    const packaged = path.join(process.resourcesPath, 'config.json');
    if (fs.existsSync(packaged)) return packaged;
  }
  return path.join(global.appRoot, process.env.CONFIG_PATH);
};

const getConfig = () => {
  const FULL_CONFIG_PATH = getConfigPath();
  console.log('getConfig', FULL_CONFIG_PATH);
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
