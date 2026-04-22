# StockPilot Inventory Manager

StockPilot is a simple, full-stack inventory management application designed to help you track your products or items. It provides a straightforward interface to add, view, edit, and delete inventory items, making stock management efficient and organized.

## Features

*   **Add New Items**: Easily add new products to your inventory with details such as name, description, quantity, and price.
*   **View Inventory List**: Browse through all your inventory items in a clear, sortable table.
*   **Edit Item Details**: Update existing item information like quantity or price with ease.
*   **Delete Items**: Remove items from your inventory when they are no longer needed.
*   **Persistence**: Inventory data is stored on the server, ensuring your stock information is saved even after the application restarts.

## Technologies Used

**Frontend:**
*   React.js
*   Tailwind CSS
*   Axios (for API communication)
*   React Router DOM (for navigation)
*   Vite (for development and building)

**Backend:**
*   Node.js
*   Express.js
*   CORS (for cross-origin requests)
*   Body-parser (for parsing request bodies)
*   UUID (for unique item IDs)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have Node.js (which includes npm) installed on your system.

*   [Node.js](https://nodejs.org/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd stockpilot-inventory-manager
    ```
    (Note: Replace `<repository-url>` with the actual URL if this were a real repository.)

2.  **Install dependencies:**
    This project uses a single `package.json` for both client and server dependencies. Navigate to the project root and install everything:
    ```bash
    npm install
    ```

### Running the Application

To run both the frontend and backend concurrently in development mode:

```bash
npm run dev
```

This command will:
*   Start the Node.js Express server on `http://localhost:5000` (restarts automatically on server file changes).
*   Start the React development server on `http://localhost:5173` (or another available port, as indicated in your terminal).

Open your web browser and navigate to the client URL (e.g., `http://localhost:5173`) to access the application.

### Running Client Only

If you want to run only the React development server:

```bash
npm run start:client
```

### Running Server Only

If you want to run only the Node.js Express server:

```bash
npm run start:server
```

### Build for Production

To create a production-ready build of the frontend:

```bash
npm run build
```

This will compile the React application into the `dist` directory. You can then serve these static files with a web server or integrate them with the Node.js backend.