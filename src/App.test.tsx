import { afterEach,describe,expect,it,vi } from 'vitest';
import { cleanup,render,screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NewProjectDialog } from './components/project/NewProjectDialog';

afterEach(cleanup);

describe('novo projeto',()=>{
 it('bloqueia a criação sem nome',async()=>{
  const create=vi.fn();render(<NewProjectDialog open close={()=>{}} create={create}/>);
  await userEvent.click(screen.getByRole('button',{name:'Criar projeto'}));
  expect(screen.getByText('Dê um nome ao projeto para continuar.')).toBeTruthy();
  expect(create).not.toHaveBeenCalled();
 });
 it('cria com nome e escolhas estruturadas',async()=>{
  const create=vi.fn();render(<NewProjectDialog open close={()=>{}} create={create}/>);
  await userEvent.type(screen.getByLabelText(/Nome do projeto/),'Checklist para dentistas');
  await userEvent.click(screen.getByRole('button',{name:'Carrossel'}));
  await userEvent.click(screen.getByRole('button',{name:'Checklist'}));
  await userEvent.click(screen.getByRole('button',{name:'Criar projeto'}));
  expect(create).toHaveBeenCalledOnce();
  expect(create.mock.calls[0][0].name).toBe('Checklist para dentistas');
  expect(create.mock.calls[0][0].type).toBe('carousel');
 });
});



