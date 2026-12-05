import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

beforeEach(() => {
  vi.spyOn(window, 'confirm').mockReturnValue(false)
})

const addTask = async (title) => {
  const user = userEvent.setup()
  const input = screen.getByRole('textbox', { name: 'Task title' })

  if (title) {
    await user.type(input, title)
  }

  await user.click(screen.getByRole('button', { name: 'Add Task' }))
  return user
}

const completeTaskByTitle = async (title) => {
  const user = userEvent.setup()
  const taskTitle = screen.getByText(title)
  const taskItem = taskTitle.closest('li')

  await user.click(within(taskItem).getByRole('button', { name: 'Complete' }))
}

describe('Task Manager', () => {
  it('adds a trimmed, active task newest first and clears the input', async () => {
    render(<App />)

    await addTask('  Buy groceries  ')

    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Task title' })).toHaveValue('')

    await addTask('Call dentist')

    const items = screen.getAllByRole('listitem')
    expect(within(items[0]).getByText('Call dentist')).toBeInTheDocument()
    expect(within(items[1]).getByText('Buy groceries')).toBeInTheDocument()
  })

  it('rejects empty and whitespace-only titles', async () => {
    render(<App />)

    await addTask('')
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid task title.')

    await addTask('   ')
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid task title.')
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('rejects duplicate titles regardless of case or surrounding whitespace', async () => {
    render(<App />)

    await addTask('Buy Groceries')
    await addTask('  buy groceries  ')

    expect(screen.getByRole('alert')).toHaveTextContent('That task already exists.')
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  it('accepts exactly 100 characters', async () => {
    render(<App />)

    await addTask('A'.repeat(100))

    expect(screen.getByText('A'.repeat(100))).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('rejects titles longer than 100 characters', async () => {
    render(<App />)

    await addTask('A'.repeat(101))

    expect(screen.getByRole('alert')).toHaveTextContent('Task title must be no more than 100 characters.')
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  })

  it('clears validation feedback after successful task creation', async () => {
    render(<App />)

    await addTask('')
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await addTask('Valid task')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('marks an active task complete and hides the Complete action', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addTask('Ship report')
    await user.click(screen.getByRole('button', { name: 'Complete' }))

    expect(screen.getByText('Completed')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Complete' })).not.toBeInTheDocument()
  })

  it('removes a task after deletion confirmation', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)

    await addTask('Temporary task')
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(window.confirm).toHaveBeenCalledWith('Delete this task?')
    expect(screen.queryByText('Temporary task')).not.toBeInTheDocument()
  })

  it('leaves a task unchanged when deletion is canceled', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    const user = userEvent.setup()
    render(<App />)

    await addTask('Keep this task')
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(window.confirm).toHaveBeenCalledWith('Delete this task?')
    expect(screen.getByText('Keep this task')).toBeInTheDocument()
  })

  it('shows All Tasks by default and includes active and completed tasks', async () => {
    render(<App />)

    await addTask('Active task')
    await addTask('Completed task')
    await completeTaskByTitle('Completed task')

    expect(screen.getByRole('button', { name: 'All Tasks' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Active task')).toBeInTheDocument()
    expect(screen.getByText('Completed task')).toBeInTheDocument()
  })

  it('filters to Active Tasks only', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addTask('Active task')
    await addTask('Completed task')
    await completeTaskByTitle('Completed task')
    await user.click(screen.getByRole('button', { name: 'Active Tasks' }))

    expect(screen.getByText('Active task')).toBeInTheDocument()
    expect(screen.queryByText('Completed task')).not.toBeInTheDocument()
  })

  it('filters to Completed Tasks only', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addTask('Active task')
    await addTask('Completed task')
    await completeTaskByTitle('Completed task')
    await user.click(screen.getByRole('button', { name: 'Completed Tasks' }))

    expect(screen.getByText('Completed task')).toBeInTheDocument()
    expect(screen.queryByText('Active task')).not.toBeInTheDocument()
  })

  it('shows the All Tasks empty state initially', () => {
    render(<App />)

    expect(screen.getByText('No tasks yet.')).toBeInTheDocument()
  })

  it('shows the Active Tasks empty state when no active tasks exist', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addTask('One task')
    await user.click(screen.getByRole('button', { name: 'Complete' }))
    await user.click(screen.getByRole('button', { name: 'Active Tasks' }))

    expect(screen.getByText('No active tasks.')).toBeInTheDocument()
  })

  it('shows the Completed Tasks empty state when no completed tasks exist', async () => {
    const user = userEvent.setup()
    render(<App />)

    await addTask('One task')
    await user.click(screen.getByRole('button', { name: 'Completed Tasks' }))

    expect(screen.getByText('No completed tasks.')).toBeInTheDocument()
  })
})
