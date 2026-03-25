import { formatBytes, formatDuration, slugify } from '../../src/utils/format';

describe('Format utilities', () => {
  describe('formatBytes', () => {
    it('formate 0 bytes', () => {
      expect(formatBytes(0)).toBe('0 B');
    });
    it('formate en KB', () => {
      expect(formatBytes(1024)).toBe('1.00 KB');
    });
    it('formate en MB', () => {
      expect(formatBytes(1048576)).toBe('1.00 MB');
    });
    it('formate en GB', () => {
      expect(formatBytes(1073741824)).toBe('1.00 GB');
    });
  });

  describe('formatDuration', () => {
    it('formate les millisecondes', () => {
      expect(formatDuration(500)).toBe('500ms');
    });
    it('formate les secondes', () => {
      expect(formatDuration(5000)).toBe('5.0s');
    });
    it('formate les minutes', () => {
      expect(formatDuration(125000)).toBe('2m 5s');
    });
  });

  describe('slugify', () => {
    it('convertit en slug', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });
    it('gere les caracteres speciaux', () => {
      expect(slugify('Café & Crème!')).toBe('caf-crme');
    });
    it('gere les espaces multiples', () => {
      expect(slugify('  multiple   spaces  ')).toBe('multiple-spaces');
    });
  });
});
