import 'dotenv/config';
import assert from 'assert';
import { Pool } from 'pg';
import {
  computeBlindIndex,
  decryptJson,
  encryptJson,
  hashPassword,
  verifyPassword,
} from '../src/lib/crypto';

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const secretUsername = 'secret_chemist_99';
  const secretEmail = 'hidden.student99@example.org';
  const secretNote = 'Личная заметка: KMnO4 в кислой среде дает Mn2+!';
  const secretAnswer = '245';

  try {
    const idRes = await pool.query<{ id: string }>('SELECT gen_random_uuid() AS id');
    const userId = idRes.rows[0].id;
    const loginBlind = computeBlindIndex(secretUsername, 'login');
    const emailBlind = computeBlindIndex(secretEmail, 'email');
    const pwHash = hashPassword('SuperStrongChemPass!2026');

    const encProfile = encryptJson(
      { username: secretUsername, email: secretEmail, displayName: 'Иван Менделеев' },
      'users.profile',
      userId
    );
    const encNote = encryptJson(
      { title: 'ОВР шпаргалка', content: secretNote },
      'notes.item',
      userId
    );
    const encSubmission = encryptJson(
      { taskId: 'fipi-29-1', userAnswer: secretAnswer, isCorrect: true },
      'submissions.item',
      userId
    );

    await pool.query(
      `INSERT INTO users (id, login_blind_index, email_blind_index, password_hash, encrypted_profile)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId, loginBlind, emailBlind, pwHash, encProfile]
    );
    await pool.query(`INSERT INTO user_notes (user_id, encrypted_note) VALUES ($1, $2)`, [
      userId,
      encNote,
    ]);
    await pool.query(
      `INSERT INTO user_submissions (user_id, task_blind_key, encrypted_payload) VALUES ($1, $2, $3)`,
      [userId, computeBlindIndex(`${userId}:fipi-29-1`, 'task'), encSubmission]
    );

    // Inspect RAW PostgreSQL rows across all tables
    const rawUser = JSON.stringify(
      (await pool.query(`SELECT * FROM users WHERE id = $1`, [userId])).rows[0]
    );
    const rawNote = JSON.stringify(
      (await pool.query(`SELECT * FROM user_notes WHERE user_id = $1`, [userId])).rows[0]
    );
    const rawSub = JSON.stringify(
      (await pool.query(`SELECT * FROM user_submissions WHERE user_id = $1`, [userId])).rows[0]
    );

    const combinedRaw = rawUser + rawNote + rawSub;

    // Zero plaintext leakage assertions!
    assert(!combinedRaw.includes(secretUsername), 'LEAK: username found in plaintext!');
    assert(!combinedRaw.includes(secretEmail), 'LEAK: email found in plaintext!');
    assert(!combinedRaw.includes('Менделеев'), 'LEAK: displayName found in plaintext!');
    assert(!combinedRaw.includes('KMnO4'), 'LEAK: note found in plaintext!');
    assert(!combinedRaw.includes(secretAnswer), 'LEAK: answer found in plaintext!');

    // Verify decryption + password verification + AAD tamper protection
    const decProfile = decryptJson<{ username: string }>(encProfile, 'users.profile', userId);
    assert.strictEqual(decProfile.username, secretUsername);
    assert.strictEqual(verifyPassword('SuperStrongChemPass!2026', pwHash), true);
    assert.strictEqual(verifyPassword('WrongPass', pwHash), false);

    // Tamper test: wrong AAD (transplanting ciphertext to another user) must throw!
    let aadBlocked = false;
    try {
      decryptJson(encProfile, 'users.profile', '00000000-0000-0000-0000-000000000000');
    } catch {
      aadBlocked = true;
    }
    assert.strictEqual(aadBlocked, true, 'AAD protection failed!');

    console.log('✅ ZERO-PLAINTEXT POSTGRESQL ENCRYPTION TEST PASSED!');
    console.log('   Raw DB profile column sample:', encProfile.slice(0, 60) + '...');
    console.log('   Raw DB login_blind_index:', loginBlind.slice(0, 32) + '...');
    console.log('   AAD cross-user transplant protection: VERIFIED');

    // Clean up test user
    await pool.query(`DELETE FROM users WHERE id = $1`, [userId]);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('❌ Encryption test failed:', err);
  process.exit(1);
});
