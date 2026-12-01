const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');

const middlewares = require('./middlewares');
const routeApi = require('./api');
const routeGit = require('./api/git');
const routeInterface = require('./api/interface');

const server = () => {
  const envPath = path.join(path.resolve(__dirname), '../.env');
  console.log('looking for .env', envPath);
  dotenv.config({ path: envPath });

  const { API_VERSION } = process.env;
  console.log('API_VERSION',API_VERSION);

  const app = express();

  global.appRoot = path.resolve(__dirname);
  app.use(morgan('dev'));
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.use(`/api/${API_VERSION}`, routeApi);
  app.use(`/api/${API_VERSION}/git`, routeGit);
  app.use(`/api/${API_VERSION}/interface`, routeInterface);

  app.use(middlewares.notFound);
  app.use(middlewares.errorHandler);

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    /* eslint-disable no-console */
    console.log(`Listening: http://localhost:${port}`);
    /* eslint-enable no-console */
  });

  return app;
};

module.exports = server;
