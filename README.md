# Comments Form Application

This is a simple React application that allows users to add comments with a rating. The application displays all submitted comments in a styled format and includes form validation to ensure proper input.

## Features

- **Add Comments**: Users can submit their name, remarks, and a rating (1-5).
- **Form Validation**: Ensures that all fields are filled correctly:
  - User name cannot be empty.
  - Remarks are required.
  - Rating must be between 1 and 5.
- **Dynamic Rendering**: Displays all comments dynamically as they are added.
- **Reset Form**: Clears the input fields after a successful submission.
- **Styling**: Comments are displayed in a visually appealing card format.

## Technologies Used

- React
- Formik (for form handling and validation)
- CSS (for styling)

## How to Run

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd comments-form
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the application in your browser at the URL provided by the terminal (e.g., `http://localhost:5173` if using Vite).

## File Structure

- `CommentsForm.jsx`: Handles the form for adding new comments.
- `Comment.jsx`: Manages the list of comments and integrates the form.
- `Comment.css`: Contains styles for the comment cards.
- `App.jsx`: Entry point for the application.

Enjoy using the Comments Form Application!