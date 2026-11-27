
import { describe, it, expect, vi } from 'vitest';
import { LeadService } from '../src/leadService.js';

describe('LeadService - Testes unitarios', () => {
  function setup() {
    const repository = {
      create: vi.fn(data => ({ id: 1, ...data })),
      findAll: vi.fn(() => []),
      findById: vi.fn(() => ({ id: 1 })),
      updateStatus: vi.fn((id, status) => ({ id, status })),
      delete: vi.fn(() => true)
    };

    return new LeadService(repository);
  }

  it('deve cadastrar um lead valido', () => {
    const lead = setup().create({
      name: 'Mariana Silva',
      company: 'Tech Solutions',
      email: 'mariana@example.com'
    });

    expect(lead.id).toBe(1);
    expect(lead.status).toBe('novo');
    expect(lead.name).toBe('Mariana Silva');
  });

  it('deve rejeitar campos obrigatorios ausentes', () => {
    expect(() => setup().create({})).toThrow();
  });

  it('deve rejeitar email invalido', () => {
    expect(() => setup().create({
      name: 'Mariana',
      company: 'Tech Solutions',
      email: 'email-invalido'
    })).toThrow('E-mail inválido.');
  });

  it('deve rejeitar telefone invalido', () => {
    expect(() => setup().create({
      name: 'Mariana',
      company: 'Tech Solutions',
      email: 'mariana@example.com',
      phone: 12345
    })).toThrow('Telefone inválido.');
  });

  it('deve qualificar um lead', () => {
    const lead = setup().updateStatus(1, 'qualificado');
    expect(lead.status).toBe('qualificado');
  });

  it('deve rejeitar status invalido', () => {
    expect(() => setup().updateStatus(1, 'invalido'))
      .toThrow('Status inválido.');
  });

  it('deve listar os leads', () => {
    expect(setup().findAll()).toEqual([]);
  });

  it('deve consultar um lead pelo ID', () => {
    expect(setup().findById(1)).toEqual({ id: 1 });
  });

  it('deve excluir um lead', () => {
    expect(setup().delete(1)).toBe(true);
  });
});
