
class LeadRepository {
  constructor(db) {
    this.db = db;
  }

  create(lead) {
    const result = this.db.prepare(`
      INSERT INTO leads (name, company, email, phone, status)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      lead.name,
      lead.company,
      lead.email,
      lead.phone,
      lead.status
    );

    return this.findById(result.lastInsertRowid);
  }

  findAll() {
    return this.db.prepare('SELECT * FROM leads ORDER BY id DESC').all();
  }

  findById(id) {
    return this.db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  }

  updateStatus(id, status) {
    this.db.prepare(
      'UPDATE leads SET status = ? WHERE id = ?'
    ).run(status, id);

    return this.findById(id);
  }

  delete(id) {
    return this.db.prepare(
      'DELETE FROM leads WHERE id = ?'
    ).run(id).changes > 0;
  }
}

module.exports = { LeadRepository };
