# Library Management System

A simple and elegant web-based library management application that allows users to manage a collection of books with add, edit, search, and delete functionality.

## Features

- **Add Books**: Add new books to the library with title, author name, and category
- **Manage Books**: View all books in a well-organized table format
- **Edit Books**: Modify book details (title, author, category) after adding
- **Delete Books**: Remove books from the library
- **Search**: Search for books in the library (ready for implementation)
- **Category Selection**: Organize books by category (Fiction, Science, History)

## Project Structure

```
Library_System/
├── library.html    # Main HTML file with form and table layout
├── index.js        # JavaScript logic for all functionality
├── index.css       # Styling for the application
└── README.md       # Project documentation
```

## How to Use

1. **Open the Application**: Open `library.html` in your web browser
2. **Add a Book**:
   - Enter the book name
   - Enter the author name
   - Select a category from the dropdown
   - Click "Add Book" button
3. **Edit a Book**: Click the "Edit" button in the action column to modify book details, then click "Save"
4. **Delete a Book**: Click the "Delete" button to remove a book from the library

## Technologies Used

- **HTML5**: Markup structure
- **CSS3**: Styling and layout
- **JavaScript**: Interactivity and DOM manipulation

## File Descriptions

### library.html
Main HTML file containing:
- Form inputs for adding books
- Dropdown select for book categories
- Search input field
- Table to display books with action buttons

### index.js
JavaScript file with functionality for:
- Adding new books to the table
- Editing existing book entries
- Deleting books
- Form validation
- Dynamic row creation and manipulation

### index.css
CSS stylesheet providing:
- Form and button styling
- Table formatting and borders
- Responsive design elements
- Color scheme for better readability

## Future Enhancements

- [ ] Implement search functionality to filter books by title or author
- [ ] Add persistent data storage using localStorage or a backend database
- [ ] Add book ISBN and publication year fields
- [ ] Implement sorting by columns
- [ ] Add book availability status
- [ ] Export books list to CSV/PDF

## Browser Compatibility

Works on all modern browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## License

This project is open source and available for personal or educational use.
