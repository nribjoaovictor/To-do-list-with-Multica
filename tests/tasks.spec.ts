import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

async function addTask(page: Page, title: string, priority?: 'Baixa' | 'Média' | 'Alta') {
  const form = page.getByRole('region', { name: 'Nova tarefa' })
  await form.getByRole('textbox', { name: 'Título da nova tarefa' }).fill(title)
  if (priority) {
    await form.getByLabel('Prioridade').selectOption({ label: priority })
  }
  await form.getByRole('button', { name: 'Adicionar tarefa' }).click()
}

function taskRow(page: Page, title: string) {
  return page.getByRole('listitem').filter({
    has: page.getByRole('checkbox', { name: title, exact: true }),
  })
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('valida o título e cadastra tarefas com as três prioridades', async ({ page }) => {
  await expect(page.getByRole('status')).toHaveText('Nenhuma tarefa cadastrada.')
  await addTask(page, '   ')
  await expect(page.getByRole('alert')).toHaveText('Informe um título para a tarefa.')
  await expect(page.getByRole('listitem')).toHaveCount(0)

  await addTask(page, '  Preparar apresentação  ', 'Alta')
  await addTask(page, 'Ler capítulo')
  await addTask(page, 'Organizar material', 'Baixa')

  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByRole('listitem')).toHaveCount(3)
  await expect(taskRow(page, 'Preparar apresentação')).toContainText('Prioridade alta')
  await expect(taskRow(page, 'Ler capítulo')).toContainText('Prioridade média')
  await expect(taskRow(page, 'Organizar material')).toContainText('Prioridade baixa')
})

test('edita o título e a prioridade e exclui somente a tarefa selecionada', async ({ page }) => {
  await addTask(page, 'Revisar versão inicial', 'Baixa')
  await addTask(page, 'Enviar relatório')

  const original = taskRow(page, 'Revisar versão inicial')
  await original.getByRole('button', { name: 'Editar tarefa: Revisar versão inicial' }).click()
  await expect(original.getByRole('textbox', { name: 'Editar título' })).toHaveValue('Revisar versão inicial')
  await expect(original.getByLabel('Prioridade')).toHaveValue('low')
  await original.getByRole('textbox', { name: 'Editar título' }).fill('Revisar versão final')
  await original.getByLabel('Prioridade').selectOption({ label: 'Alta' })
  await original.getByRole('button', { name: 'Salvar', exact: true }).click()

  const updated = taskRow(page, 'Revisar versão final')
  await expect(original).toHaveCount(0)
  await expect(updated).toContainText('Prioridade alta')
  await updated.getByRole('button', { name: 'Excluir tarefa: Revisar versão final' }).click()
  await expect(updated).toHaveCount(0)
  await expect(taskRow(page, 'Enviar relatório')).toBeVisible()
  await expect(page.getByRole('listitem')).toHaveCount(1)
})

test('conclui, reabre e filtra tarefas por status', async ({ page }) => {
  await addTask(page, 'Revisar texto')
  await addTask(page, 'Publicar texto')
  const review = page.getByRole('checkbox', { name: 'Revisar texto' })
  const publish = page.getByRole('checkbox', { name: 'Publicar texto' })
  const statusFilter = page.getByLabel('Filtrar por status')

  await review.check()
  await expect(taskRow(page, 'Revisar texto')).toContainText('Concluída')
  await statusFilter.selectOption({ label: 'Pendentes' })
  await expect(review).toHaveCount(0)
  await expect(publish).toBeVisible()

  await statusFilter.selectOption({ label: 'Concluídas' })
  await expect(review).toBeChecked()
  await expect(publish).toHaveCount(0)
  await review.click()
  await expect(page.getByRole('status')).toHaveText('Nenhuma tarefa para este filtro.')

  await statusFilter.selectOption({ label: 'Todas' })
  await expect(page.getByRole('listitem')).toHaveCount(2)
  await expect(review).not.toBeChecked()
  await expect(taskRow(page, 'Revisar texto')).toContainText('Pendente')
})

test('restaura título, status e prioridade e mantém exclusões após recarregar', async ({ page }) => {
  await addTask(page, 'Estudar')
  await addTask(page, 'Remover lembrete', 'Baixa')
  const original = taskRow(page, 'Estudar')
  await original.getByRole('button', { name: 'Editar tarefa: Estudar' }).click()
  await original.getByRole('textbox', { name: 'Editar título' }).fill('Estudar matemática')
  await original.getByLabel('Prioridade').selectOption({ label: 'Alta' })
  await original.getByRole('button', { name: 'Salvar', exact: true }).click()

  const restored = page.getByRole('checkbox', { name: 'Estudar matemática' })
  await restored.check()
  await page.getByRole('button', { name: 'Excluir tarefa: Remover lembrete' }).click()
  await page.reload()

  await expect(page.getByRole('listitem')).toHaveCount(1)
  await expect(restored).toBeChecked()
  await expect(taskRow(page, 'Estudar matemática')).toContainText('Prioridade alta')
  await expect(taskRow(page, 'Estudar matemática')).toContainText('Concluída')
})
