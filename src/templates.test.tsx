import { cleanup,render,screen } from '@testing-library/react';
import { afterEach,describe,expect,it } from 'vitest';
import { createProject } from './models';
import { SocialCanvas,TEMPLATE_LABELS } from './templates';

afterEach(cleanup);

describe('templates',()=>{
 it.each(Object.entries(TEMPLATE_LABELS))('renderiza %s (%s)',family=>{const project=createProject('Templates','feed-portrait','single',family as keyof typeof TEMPLATE_LABELS);render(<SocialCanvas project={project} slide={project.slides[0]} index={0}/>);expect(screen.getByTestId('social-canvas')).toBeTruthy();expect(screen.getByAltText('RanTech')).toBeTruthy()});
});