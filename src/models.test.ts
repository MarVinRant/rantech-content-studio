import { describe,expect,it } from 'vitest';
import { createProject,validateProject } from './models';
import { slugify } from './export';
describe('project model',()=>{it('creates a valid versioned project',()=>{expect(validateProject(createProject('Teste','feed-portrait','single','cover')).success).toBe(true)});it('creates predictable filenames',()=>{expect(slugify('Clareza & Confiança')).toBe('clareza-confianca')})});
