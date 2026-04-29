'use client';

import { Todo } from '@prisma/client';
import { useState } from 'react';

interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, data: any) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState(todo.status);

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus as any);
    const completionTime =
      newStatus === 'COMPLETED' ? new Date().toISOString() : null;
    await onUpdate(todo.id, {
      status: newStatus,
      completionTime,
    });
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this todo?')) {
      await onDelete(todo.id);
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-green-100 text-green-800',
  };

  return (
    <div className="border rounded-lg p-4 mb-3 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-800">{todo.title}</h3>
          {todo.description && (
            <p className="text-gray-600 text-sm mt-1">{todo.description}</p>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 text-sm font-medium ml-2"
        >
          Delete
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
        <div>
          <span className="text-gray-500">Created:</span>
          <p className="text-gray-700">{formatDate(todo.createdAt)}</p>
        </div>
        <div>
          <span className="text-gray-500">Expected Completion:</span>
          <p className="text-gray-700">
            {formatDate(todo.expectedCompletionTime)}
          </p>
        </div>
        {todo.completionTime && (
          <div>
            <span className="text-gray-500">Completed:</span>
            <p className="text-gray-700">{formatDate(todo.completionTime)}</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <select
          value={status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer ${
            statusColors[status as keyof typeof statusColors]
          }`}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
    </div>
  );
}
