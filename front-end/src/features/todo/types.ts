import type { Todo } from '@/features/todo/schemas.ts';
import TodoEditForm from '@/features/todo/TodoEditForm.tsx';

export type TodoFormProps = {
  onAdd: (text: string) => Promise<boolean>;
};

export type TodoListProps = {
  todos: Todo[];
  onToggle: (todo: Todo) => Promise<boolean>;
  onEdit: (id: number, newText: string) => Promise<boolean>;
  onDelete: (id: number) => Promise<boolean>;
};

export type TodoItemsProps = Omit<TodoListProps, 'todos'> & {
  todo: Todo;
};

export type TodoEditFormProps = {
  todo: Todo;
  onSave: (text: string) => Promise<boolean>;
  onCancel: () => void;
};

export type TodoStatsProps = {
  todos: Todo[];
};
