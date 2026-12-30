import { describe, expect, it } from 'vitest';
import { validateEnv } from './env.js';

const DATABASE_URL = 'postgresql://user:secret@localhost:5432/db';

describe('validateEnv', () => {
  it('uses port 3000 by default', () => {
    expect(validateEnv({ DATABASE_URL })).toEqual({ PORT: 3000, DATABASE_URL });
  });

  it('converts PORT from a string to a number', () => {
    expect(validateEnv({ DATABASE_URL, PORT: '4000' }).PORT).toBe(4000);
  });

  it.each(['abc', '0', '70000'])('rejects PORT=%s', (PORT) => {
    expect(() => validateEnv({ DATABASE_URL, PORT })).toThrow(/PORT/);
  });

  it('names DATABASE_URL when it is missing', () => {
    expect(() => validateEnv({})).toThrow(/DATABASE_URL/);
  });

  it('rejects a URL of another database without printing its value', () => {
    const url = 'mysql://user:secret@localhost/db';
    expect(() => validateEnv({ DATABASE_URL: url })).toThrow(/DATABASE_URL/);
    expect(() => validateEnv({ DATABASE_URL: url })).not.toThrow(/secret/);
  });
});
