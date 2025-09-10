# Cloudinary Setup Instructions

## Backend Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/paisawapas

# Server Configuration
PORT=5000

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

## Cloudinary Account Setup

1. Go to [Cloudinary](https://cloudinary.com/) and create a free account
2. After signing up, go to your Dashboard
3. Copy the following values from your Dashboard:
   - Cloud Name
   - API Key
   - API Secret
4. Add these values to your `.env` file

## Features Added

### Backend
- ✅ Cloudinary integration for image storage
- ✅ Multiple image upload support (up to 10 images per product)
- ✅ Image deletion from Cloudinary when products are deleted
- ✅ Individual image deletion endpoint
- ✅ Updated Product model to support multiple images
- ✅ Multer middleware for file upload handling

### Frontend
- ✅ Drag & drop image upload interface
- ✅ Multiple image preview and management
- ✅ Image removal functionality
- ✅ Updated ProductCard to display multiple images
- ✅ Enhanced clear filters functionality
- ✅ Backward compatibility with existing image_url field

## Installation

### Backend Dependencies
```bash
cd backend
npm install
```

### Frontend Dependencies
```bash
cd frontend
npm install
```

## Usage

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```

3. Navigate to the add/edit product page to test image uploads
4. Use the search filters and test the "Clear all filters" functionality

## Image Upload Features

- **Drag & Drop**: Users can drag images directly onto the upload area
- **Click to Upload**: Users can click the upload area to select files
- **Multiple Images**: Support for up to 10 images per product
- **File Validation**: Only image files (JPG, PNG, GIF, WebP) are accepted
- **Size Limit**: Maximum 5MB per image
- **Preview**: Real-time preview of uploaded images
- **Remove**: Users can remove individual images before saving
- **Cloud Storage**: Images are automatically uploaded to Cloudinary

## API Endpoints

- `POST /api/products` - Create product with images
- `PUT /api/products/:id` - Update product with images
- `DELETE /api/products/:id` - Delete product and all its images
- `DELETE /api/products/:id/images/:publicId` - Delete specific image
