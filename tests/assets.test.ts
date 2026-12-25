import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

// 截图由 scripts/import-shots.py 从 Android 仓库的截图流水线导入。
// 这里锁四件事:尺寸正确、深浅两版各归其位、没有重复图、目录里没有多余的旧图。
const dir = new URL('../src/assets/screenshots/', import.meta.url);
const size = (file: string): [number, number] => {
  const b = readFileSync(new URL(file, dir));
  if (!(b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47)) {
    throw new Error(`${file}: 非 PNG`);
  }
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

/** 不透明像素的平均灰度,0 最暗、255 最亮。小组件圆角外是透明的,不计入。 */
const brightness = async (file: string): Promise<number> => {
  const data = await sharp(fileURLToPath(new URL(file, dir))).resize(64).ensureAlpha().raw().toBuffer();
  let sum = 0;
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 250) continue;
    sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    count += 1;
  }
  return sum / count;
};

const PHONE: [number, number] = [1080, 2209];
const expected: Record<string, [number, number]> = {
  '01-schedule-week': PHONE,
  '02-schedule-grid': PHONE,
  '03-today': PHONE,
  '04-mine': PHONE,
  '08-course-detail': PHONE,
  '09-manage': PHONE,
  '11-theme': PHONE,
  '22-reminder': PHONE,
  '25-schools': PHONE,
  '26-import-preview': PHONE,
  '28-holiday': PHONE,
  '31-conflict-fold': PHONE,
  '33-tablet': [2560, 1432],
  'widget-today': [1200, 704],
  'widget-twoday': [1200, 824],
  'widget-weekgrid': [1520, 2160],
  'widget-weeklist': [1520, 680],
  'widget-weekview': [1520, 680],
};
const files = Object.keys(expected).flatMap((name) => [`${name}-light.png`, `${name}-dark.png`]);

describe('应用截图', () => {
  it('目录内容与清单一致,深浅成对', () => {
    expect(readdirSync(dir).filter((f) => f.endsWith('.png')).sort()).toEqual([...files].sort());
  });

  it.each(files)('%s 尺寸正确', (file) => {
    expect(size(file)).toEqual(expected[file.replace(/-(light|dark)\.png$/, '')]);
  });

  it.each(Object.keys(expected))('%s 的浅色版偏亮、深色版偏暗', async (name) => {
    expect(await brightness(`${name}-light.png`)).toBeGreaterThan(128);
    expect(await brightness(`${name}-dark.png`)).toBeLessThan(128);
  });

  it('没有两张图内容相同', () => {
    const digests = files.map((f) => createHash('sha256').update(readFileSync(new URL(f, dir))).digest('hex'));
    expect(new Set(digests).size).toBe(files.length);
  });

  it('每张图都有页面引用', () => {
    const sections = new URL('../src/components/sections/', import.meta.url);
    const source = readdirSync(sections).filter((f) => f.endsWith('.astro'))
      .map((f) => readFileSync(new URL(f, sections), 'utf8')).join('\n');
    expect(files.filter((f) => !source.includes(`/screenshots/${f}`))).toEqual([]);
  });
});
