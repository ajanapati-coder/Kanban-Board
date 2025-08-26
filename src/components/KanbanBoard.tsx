'use client';

import React, { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { Board, Task, Column } from '@/types';
import { createNewBoard, moveTask, addTaskToColumn, updateTask, deleteTask, createNewTask } from '@/lib/boardUtils';
import Column from './Column';
import TaskModal from './TaskModal';

export default function KanbanBoard() {
  const [board, setBoard] = useState<Board | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string>('');

  useEffect(() => {
    // Initialize with a default board
    const defaultBoard = createNewBoard('My Kanban Board');
    setBoard(defaultBoard);
  }, []);

  const handleDragEnd = (result: DropResult) => {
    if (!board || !result.destination) return;

    const newBoard = moveTask(board, result);
    setBoard(newBoard);
  };

  const handleAddTask = (columnId: string) => {
    setActiveColumnId(columnId);
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    // Find the column ID for this task
    const column = board?.columns.find(col => col.tasks.some(t => t.id === task.id));
    if (column) {
      setActiveColumnId(column.id);
    }
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    if (!board) return;
    
    const newBoard = deleteTask(board, activeColumnId || '', taskId);
    setBoard(newBoard);
  };

  const handleSaveTask = (taskData: Partial<Task>) => {
    if (!board) return;

    if (editingTask) {
      // Update existing task
      const newBoard = updateTask(board, activeColumnId, editingTask.id, taskData);
      setBoard(newBoard);
    } else {
      // Create new task
      const newTask = createNewTask(
        taskData.title || '',
        taskData.description || '',
        taskData.priority || 'medium'
      );
      
      // Add additional properties if provided
      if (taskData.assignee) newTask.assignee = taskData.assignee;
      if (taskData.dueDate) newTask.dueDate = taskData.dueDate;

      const newBoard = addTaskToColumn(board, activeColumnId, newTask);
      setBoard(newBoard);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    setActiveColumnId('');
  };

  if (!board) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {board.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize your tasks and track progress with this interactive Kanban board
          </p>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex gap-6 overflow-x-auto pb-6">
            {board.columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                onAddTask={handleAddTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>
        </DragDropContext>

        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
          task={editingTask}
          columnId={activeColumnId}
        />
      </div>
    </div>
  );
}
