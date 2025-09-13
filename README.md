# StrikeTasks

A minimal, visually responsive task management application built with React and Material-UI.

## Features

- Add and manage tasks with names, descriptions, and deadlines
- Visual feedback with strikethrough on task completion
- Move completed tasks to a dedicated log section
- Chronological ordering of tasks by deadline
- Clean and intuitive user interface

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd striketasks
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Usage

- **Adding Tasks**: Click the "+" button to add a new task. Fill in the task name (required), description (optional), and deadline.
- **Completing Tasks**: Click the circle icon next to a task to mark it as complete (adds strikethrough).
- **Moving to Log**: After marking a task as complete, hover over it to reveal the "Move to Log" button.
- **Viewing Completed Tasks**: Click the checklist icon in the header to view completed tasks.
- **Clearing Log**: In the completed tasks view, click the broom icon to clear all completed tasks.

## Built With

- React
- TypeScript
- Material-UI
- React Router
- Day.js for date handling

## License

This project is licensed under the MIT License.
