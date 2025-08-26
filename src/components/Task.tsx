'use client';

import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Task as TaskType } from '@/types';
import { cn } from '@/lib/utils';
import { Calendar, User, Trash2, Edit } from 'lucide-react';

interface TaskProps {
  task: TaskType;
  index: number;
  onEdit: (task: TaskType) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = {
  low: 'bg-green-100 text-green-800 border-green-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  high: 'bg-red-100 text-red-800 border-red-200',
};

const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function Task({ task, index, onEdit, onDelete }: TaskProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={cn(
            'bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 mb-3 cursor-grab active:cursor-grabbing',
            snapshot.isDragging && 'shadow-lg rotate-2 scale-105'
          )}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-medium text-gray-900 dark:text-gray-100 text-sm line-clamp-2">
              {task.title}
            </h3>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit(task)}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Edit task"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                title="Delete task"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 dark:text-gray-400 text-xs mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <span
              className={cn(
                'px-2 py-1 text-xs font-medium rounded-full border',
                priorityColors[task.priority]
              )}
            >
              {priorityLabels[task.priority]}
            </span>

            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              {task.assignee && (
                <div className="flex items-center gap-1">
                  <User size={12} />
                  <span className="truncate max-w-16">{task.assignee}</span>
                </div>
              )}
              {task.dueDate && (
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  <span>{formatDate(task.dueDate)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
