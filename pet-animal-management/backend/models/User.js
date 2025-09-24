const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  // Create a new user
  static async create(userData) {
    const { name, email_id, password, user_type } = userData;
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    try {
      const [result] = await pool.query(
        'INSERT INTO users (name, email_id, password, user_type) VALUES (?, ?, ?, ?)',
        [name, email_id, hashedPassword, user_type]
      );
      
      return { id: result.insertId, name, email_id, user_type };
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }
  
  // Find user by email
  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email_id = ?', [email]);
    return rows[0];
  }
  
  // Find user by ID
  static async findById(id) {
    const [rows] = await pool.query('SELECT id, name, email_id, user_type FROM users WHERE id = ?', [id]);
    return rows[0];
  }
  
  // Get all users
  static async findAll() {
    const [rows] = await pool.query('SELECT id, name, email_id, user_type FROM users');
    return rows;
  }
  
  // Update user
  static async update(id, userData) {
    const { name, email_id, user_type } = userData;
    
    const [result] = await pool.query(
      'UPDATE users SET name = ?, email_id = ?, user_type = ? WHERE id = ?',
      [name, email_id, user_type, id]
    );
    
    return result.affectedRows > 0;
  }
  
  // Update password
  static async updatePassword(id, newPassword) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    
    const [result] = await pool.query(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, id]
    );
    
    return result.affectedRows > 0;
  }
  
  // Delete user
  static async delete(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
  
  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;