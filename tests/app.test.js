
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import { createDatabase } from '../src/database.js';
import { LeadRepository } from '../src/leadRepository.js';
import { LeadService } from '../src/leadService.js';
import { createApp } from '../src/app.js';

describe('LeadFlow - Testes de integracao', () => {
  let db;
  let app;

  beforeEach(() => {
    db = createDatabase(':memory:');
    const repository = new LeadRepository(db);
    const service = new LeadService(repository);
    app = createApp(service);
  });

  afterEach(() => {
    db.close();
  });

  const leadData = {
    name: 'Mariana Silva',
    company: 'Tech Solutions',
    email: 'mariana@example.com',
    phone: '85999999999'
  };

  it('deve verificar a saude da API', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('deve executar o fluxo completo de um lead', async () => {
    const created = await request(app)
      .post('/leads')
      .send(leadData);

    expect(created.status).toBe(201);
    expect(created.body.status).toBe('novo');

    const id = created.body.id;

    const list = await request(app).get('/leads');
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);

    const found = await request(app).get(`/leads/${id}`);
    expect(found.status).toBe(200);
    expect(found.body.email).toBe(leadData.email);

    const updated = await request(app)
      .patch(`/leads/${id}`)
      .send({ status: 'qualificado' });

    expect(updated.status).toBe(200);
    expect(updated.body.status).toBe('qualificado');

    const deleted = await request(app).delete(`/leads/${id}`);
    expect(deleted.status).toBe(204);

    const missing = await request(app).get(`/leads/${id}`);
    expect(missing.status).toBe(404);
  });

  it('deve rejeitar cadastro invalido', async () => {
    const res = await request(app)
      .post('/leads')
      .send({});

    expect(res.status).toBe(400);
  });

  it('deve rejeitar status invalido', async () => {
    const res = await request(app)
      .patch('/leads/1')
      .send({ status: 'invalido' });

    expect(res.status).toBe(400);
  });

  it('deve disponibilizar metricas', async () => {
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(res.text).toContain('http_request_duration_seconds');
  });
});
