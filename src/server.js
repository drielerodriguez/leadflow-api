
require('dotenv').config();

const pino = require('pino');
const { createDatabase } = require('./database');
const { LeadRepository } = require('./leadRepository');
const { LeadService } = require('./leadService');
const { createApp } = require('./app');

const logger = pino({
  level: process.env.LOG_LEVEL || 'info'
});

const db = createDatabase(
  process.env.DATABASE_PATH || './data/leadflow.db'
);

const repository = new LeadRepository(db);
const service = new LeadService(repository);
const app = createApp(service);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`LeadFlow API rodando na porta ${PORT}`);
});
