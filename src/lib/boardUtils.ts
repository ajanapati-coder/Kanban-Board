import { Board, Column, Task, DragResult } from '@/types';

export const createNewTask = (title: string, description: string, priority: 'low' | 'medium' | 'high' = 'medium'): Task => {
  const now = new Date().toISOString();
  return {
    id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title,
    description,
    priority,
    createdAt: now,
    updatedAt: now,
  };
};

export const createNewColumn = (title: string): Column => {
  return {
    id: `column-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title,
    tasks: [],
  };
};

export const createNewBoard = (title: string): Board => {
  return {
    id: `board-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title,
    columns: [
      createNewColumn('To Do'),
      createNewColumn('In Progress'),
      createNewColumn('Done'),
    ],
  };
};

export const moveTask = (board: Board, result: DragResult): Board => {
  const { source, destination, draggableId } = result;

  if (!destination) return board;

  const sourceColumn = board.columns.find(col => col.id === source.droppableId);
  const destColumn = board.columns.find(col => col.id === destination.droppableId);

  if (!sourceColumn || !destColumn) return board;

  const task = sourceColumn.tasks.find(t => t.id === draggableId);
  if (!task) return board;

  const newBoard = { ...board };
  const newSourceColumn = { ...sourceColumn };
  const newDestColumn = { ...destColumn };

  // Remove from source
  newSourceColumn.tasks = sourceColumn.tasks.filter(t => t.id !== draggableId);
  
  // Add to destination
  if (source.droppableId === destination.droppableId) {
    // Same column, reorder
    const newTasks = Array.from(sourceColumn.tasks);
    newTasks.splice(source.index, 1);
    newTasks.splice(destination.index, 0, task);
    newSourceColumn.tasks = newTasks;
  } else {
    // Different column
    const newDestTasks = Array.from(destColumn.tasks);
    newDestTasks.splice(destination.index, 0, task);
    newDestColumn.tasks = newDestTasks;
  }

  newBoard.columns = board.columns.map(col => {
    if (col.id === source.droppableId) return newSourceColumn;
    if (col.id === destination.droppableId) return newDestColumn;
    return col;
  });

  return newBoard;
};

export const addTaskToColumn = (board: Board, columnId: string, task: Task): Board => {
  const newBoard = { ...board };
  const columnIndex = newBoard.columns.findIndex(col => col.id === columnId);
  
  if (columnIndex !== -1) {
    newBoard.columns[columnIndex] = {
      ...newBoard.columns[columnIndex],
      tasks: [...newBoard.columns[columnIndex].tasks, task],
    };
  }

  return newBoard;
};

export const updateTask = (board: Board, columnId: string, taskId: string, updates: Partial<Task>): Board => {
  const newBoard = { ...board };
  const columnIndex = newBoard.columns.findIndex(col => col.id === columnId);
  
  if (columnIndex !== -1) {
    const taskIndex = newBoard.columns[columnIndex].tasks.findIndex(task => task.id === taskId);
    
    if (taskIndex !== -1) {
      newBoard.columns[columnIndex].tasks[taskIndex] = {
        ...newBoard.columns[columnIndex].tasks[taskIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
    }
  }

  return newBoard;
};

export const deleteTask = (board: Board, columnId: string, taskId: string): Board => {
  const newBoard = { ...board };
  const columnIndex = newBoard.columns.findIndex(col => col.id === columnId);
  
  if (columnIndex !== -1) {
    newBoard.columns[columnIndex] = {
      ...newBoard.columns[columnIndex],
      tasks: newBoard.columns[columnIndex].tasks.filter(task => task.id !== taskId),
    };
  }

  return newBoard;
};
