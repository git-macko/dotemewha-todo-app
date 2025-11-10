import { Task } from '../constants/types'
import { supabase } from '../lib/supabase'

export const taskService = {
  // GET all tasks
  async getTasks(): Promise<Task[]> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Supabase error fetching tasks:', error)
        throw new Error(`Failed to fetch tasks: ${error.message}`)
      }
      
      return data || []
    } catch (error) {
      console.error('Error in getTasks:', error)
      throw error
    }
  },

  // CREATE new task
  async createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    try {
      // Convert Date to string for Supabase
      const taskToInsert = {
        ...task,
        recurrence: task.recurrence || 'once', // Default to 'once'
        date: task.date instanceof Date ? task.date.toISOString() : task.date,
        created_at: new Date().toISOString(),
      }

      const { data, error } = await supabase
        .from('tasks')
        .insert([taskToInsert])
        .select()
        .single()

      if (error) {
        console.error('Supabase error creating task:', error)
        throw new Error(`Failed to create task: ${error.message}`)
      }
      
      if (!data) {
        throw new Error('No data returned from Supabase')
      }
      
      return data
    } catch (error) {
      console.error('Error in createTask:', error)
      throw error
    }
  },

  // UPDATE task
  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Supabase error updating task:', error)
        throw new Error(`Failed to update task: ${error.message}`)
      }
      
      if (!data) {
        throw new Error('No data returned from Supabase')
      }
      
      return data
    } catch (error) {
      console.error('Error in updateTask:', error)
      throw error
    }
  },

  // DELETE task
  async deleteTask(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Supabase error deleting task:', error)
        throw new Error(`Failed to delete task: ${error.message}`)
      }
    } catch (error) {
      console.error('Error in deleteTask:', error)
      throw error
    }
  }
}