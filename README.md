# File Upload Frontend

A simple frontend for uploading images, built with HTML, CSS, and JavaScript. This project works in conjunction with the [File Upload Backend](https://github.com/RobbyRunge/file-upload-backend).

## 📝 Description

This frontend allows users to:
- Select images and display a preview
- Send selected images to a backend via API
- Use a user-friendly interface for the upload process

## 🚀 Features

- **Image Preview**: Instant display of selected image before upload
- **File Selection**: Support for file selection via input field
- **API Integration**: Communication with backend via REST API
- **Responsive Design**: Attractive design for various screen sizes
- **Error Handling**: Robust handling of upload errors

## 📁 Project Structure

```
file-upload-frontend/
├── index.html          # Main HTML file
├── script.js           # JavaScript logic for upload and preview
├── style.css           # Styling and layout
└── README.md           # This file
```

## 🛠️ Installation and Setup

### Prerequisites

1. **Start Backend**: This frontend requires the [File Upload Backend](https://github.com/RobbyRunge/file-upload-backend)
   
   ```bash
   # Clone and start the backend
   git clone https://github.com/RobbyRunge/file-upload-backend.git
   cd file-upload-backend
   # Follow the instructions in the backend README
   ```

2. **Start Frontend**:
   ```bash
   # Clone this repository
   git clone https://github.com/RobbyRunge/file-upload-frontend.git
   cd file-upload-frontend
   
   # Simply open index.html in a browser
   # Or use a local server (e.g., Live Server Extension in VS Code)
   ```

### API Configuration

The frontend is configured by default for a backend API at `http://127.0.0.1:8000/api/`. 

If your backend runs on a different URL, change the constant in `script.js`:

```javascript
const API_BASE_URL = 'http://your-backend-url:port/api/';
```

## 📖 Usage

1. **Start Backend**: Make sure the backend is running (see [Backend Repository](https://github.com/RobbyRunge/file-upload-backend))
2. **Open Frontend**: Open the `index.html` in a web browser
3. **Select Image**: Click "Browse" and select an image
4. **Preview**: The selected image will automatically be displayed as a preview
5. **Upload**: Click "Upload" to send the image to the backend

## 🔧 Technical Details

### JavaScript Functions

- `fileInputChange(element)`: Displays a preview of the selected image
- `uploadSubmit(event)`: Handles form submission and starts the upload
- `postImg(endpoint, data)`: Sends the file via POST request to the backend

### API Integration

The frontend communicates with the backend via:
- **Endpoint**: `POST /api/upload/`
- **Content-Type**: `multipart/form-data`
- **File Field**: `file`

## 🤝 Backend Integration

This frontend is specifically designed for the [File Upload Backend](https://github.com/RobbyRunge/file-upload-backend). 

**Important Notes**:
- The backend must be started before the frontend
- Both projects must run simultaneously
- The CORS settings in the backend must allow the frontend domain

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**: Make sure the backend allows CORS for your frontend URL
2. **Connection Errors**: Check if the backend is running and accessible at the correct URL
3. **File Not Sent**: Check the browser console for JavaScript errors

### Using Browser Console

Open the developer tools (F12) and check the console for detailed error messages.

## 📞 Support

If you encounter problems:
1. Check the browser console for error messages
2. Make sure the backend is running
3. Check the Network tab in developer tools

## 🎯 Learning Objectives

This project demonstrates:
- Frontend-backend communication via APIs
- File upload with FormData
- JavaScript FileReader API
- Asynchronous programming with async/await
- Error handling for HTTP requests