
const express = require('express');
const pinoHttp = require('pino-http');
const promClient = require('prom-client');

function createApp(service) {
  const app = express();
  const registry = new promClient.Registry();

  const requestDuration = new promClient.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duracao das requisicoes HTTP em segundos',
    labelNames: ['method', 'status_code'],
    registers: [registry]
  });

  app.use(express.json());

  app.use(pinoHttp({
    level: process.env.LOG_LEVEL || 'info',
    redact: ['req.headers.authorization', 'req.headers.cookie']
  }));

  app.use((req, res, next) => {
    const end = requestDuration.startTimer();

    res.on('finish', () => {
      end({
        method: req.method,
        status_code: String(res.statusCode)
      });
    });

    next();
  });

  app.get('/', (req, res) => {
    res.json({
      message: 'LeadFlow API funcionando!',
      version: '1.0.0'
    });
  });

  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', registry.contentType);
    res.send(await registry.metrics());
  });

  app.post('/leads', (req, res) => {
    try {
      const lead = service.create(req.body);
      res.status(201).json(lead);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/leads', (req, res) => {
    res.json(service.findAll());
  });

  app.get('/leads/:id', (req, res) => {
    const lead = service.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        error: 'Lead nao encontrado.'
      });
    }

    res.json(lead);
  });

  app.patch('/leads/:id', (req, res) => {
    try {
      const lead = service.updateStatus(
        req.params.id,
        req.body?.status
      );

      if (!lead) {
        return res.status(404).json({
          error: 'Lead nao encontrado.'
        });
      }

      res.json(lead);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete('/leads/:id', (req, res) => {
    const deleted = service.delete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Lead nao encontrado.'
      });
    }

    res.status(204).send();
  });

  return app;
}

module.exports = { createApp };
