
const VALID_STATUSES = [
  'novo',
  'em_qualificacao',
  'qualificado',
  'descartado'
];

class LeadService {
  constructor(repository) {
    this.repository = repository;
  }

  create(data) {
    if (!data || typeof data.name !== 'string' ||
        typeof data.company !== 'string' ||
        typeof data.email !== 'string' ||
        !data.name.trim() || !data.company.trim() ||
        !data.email.trim()) {
      throw new Error('Nome, empresa e e-mail são obrigatórios.');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error('E-mail inválido.');
    }

    if (data.phone != null && typeof data.phone !== 'string') {
      throw new Error('Telefone inválido.');
    }

    return this.repository.create({
      name: data.name.trim(),
      company: data.company.trim(),
      email: data.email.trim(),
      phone: data.phone || null,
      status: 'novo'
    });
  }

  findAll() {
    return this.repository.findAll();
  }

  findById(id) {
    return this.repository.findById(id);
  }

  updateStatus(id, status) {
    if (!VALID_STATUSES.includes(status)) {
      throw new Error('Status inválido.');
    }

    return this.repository.updateStatus(id, status);
  }

  delete(id) {
    return this.repository.delete(id);
  }
}

module.exports = { LeadService };
