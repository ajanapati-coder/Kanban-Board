# Kanban Board

A modern, interactive Kanban board built with Next.js, TypeScript, and Tailwind CSS. This application allows you to organize tasks into columns, drag and drop tasks between columns, and manage task details with a clean, responsive interface.

## Features

- 🎯 **Drag & Drop**: Intuitive task management with smooth drag and drop functionality
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🌙 **Dark Mode**: Automatic dark mode support based on system preferences
- ✏️ **Task Management**: Add, edit, and delete tasks with detailed information
- 🏷️ **Priority Levels**: Set task priorities (Low, Medium, High) with color coding
- 👤 **Assignee Support**: Assign tasks to team members
- 📅 **Due Dates**: Set and track task deadlines
- 🎨 **Modern UI**: Clean, professional interface built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Drag & Drop**: react-beautiful-dnd
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd kanban-board
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

### Adding Tasks
- Click the "Add Task" button in any column
- Fill in the task details (title, description, priority, assignee, due date)
- Click "Add Task" to create the task

### Editing Tasks
- Click the edit icon (pencil) on any task card
- Modify the task details
- Click "Update Task" to save changes

### Moving Tasks
- Drag and drop tasks between columns
- Reorder tasks within the same column
- Visual feedback during drag operations

### Deleting Tasks
- Click the delete icon (trash) on any task card
- Tasks are immediately removed from the board

## Project Structure

```
kanban-board/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page
│   ├── components/         # React components
│   │   ├── KanbanBoard.tsx # Main board component
│   │   ├── Column.tsx      # Column component
│   │   ├── Task.tsx        # Individual task component
│   │   └── TaskModal.tsx   # Task form modal
│   ├── lib/                # Utility functions
│   │   ├── boardUtils.ts   # Board state management
│   │   └── utils.ts        # General utilities
│   └── types/              # TypeScript type definitions
│       └── index.ts        # Main type definitions
├── package.json            # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md              # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Adding New Columns
Modify the `createNewBoard` function in `src/lib/boardUtils.ts` to add or change default columns.

### Styling
The application uses Tailwind CSS. Modify `tailwind.config.js` and component classes to customize the appearance.

### Task Properties
Extend the `Task` interface in `src/types/index.ts` to add new task properties.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please open an issue on the repository.
