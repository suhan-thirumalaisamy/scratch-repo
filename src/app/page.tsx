'use client';

import { useEffect, useState } from 'react';
import { Todo } from '@prisma/client';
import { TodoForm } from '@/components/TodoForm';
import { TodoList } from '@/components/TodoList';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos');
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      }
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async (data: {
    title: string;
    description?: string;
    expectedCompletionTime?: string;
  }) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchTodos();
      } else {
        alert('Failed to add todo');
      }
    } catch (error) {
      console.error('Error adding todo:', error);
      alert('Failed to add todo');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Todo Application
          </h1>
          <p className="text-gray-600">
            Manage your tasks with status tracking and completion times
          </p>
        </div>

        <TodoForm onSubmit={handleAddTodo} />

        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading todos...</p>
          </div>
        ) : (
          <TodoList initialTodos={todos} onRefresh={fetchTodos} />
        )}
      </div>
    </main>
  );
}
