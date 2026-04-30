# Karnataka Tourism Explorer

A beautiful and interactive web application for exploring Karnataka's tourist destinations, built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB (MERN Stack).

## 🌟 Features

- **Interactive Home Page**: Welcome section with Karnataka geography and featured attractions
- **Directions Page**: Browse districts by region (North, South, East, West Karnataka)
- **Districts Page**: View all 31 Karnataka districts with detailed information
- **Tourist Places Page**: Filter and explore places by category (Historical, Nature, Beaches, Wildlife, Pilgrimage)
- **Favorites System**: Save and manage favorite destinations
- **Contact Form**: Send messages with MongoDB backend storage
- **Google Maps Integration**: View exact locations of tourist spots
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)
- MongoDB (local installation or cloud service like MongoDB Atlas)

### Installation

1. **Clone or download the project files**

2. **Install dependencies:**
   ```bash
   npm install
   ```

### MongoDB Installation

**For Windows:**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install MongoDB and start the MongoDB service
3. Alternatively, use MongoDB Atlas (cloud): Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)

**For other platforms:**
- **macOS:** `brew install mongodb/brew/mongodb-community`
- **Linux:** Follow instructions at [docs.mongodb.com/manual/installation](https://docs.mongodb.com/manual/installation/)

**Alternative: MongoDB Atlas (Cloud)**
- Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
- Create a free cluster
- Get your connection string and set it as `MONGODB_URI` environment variable

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
karnataka-tourism-explorer/
├── index.html          # Main HTML file
├── style.css           # CSS stylesheets
├── script.js           # Frontend JavaScript
├── server.js           # Node.js Express server
├── models/
│   └── Contact.js      # MongoDB Contact model
├── package.json        # Node.js dependencies
├── README.md          # This file
└── .gitignore         # Git ignore rules
```
```

## �️ Database Setup

### MongoDB Configuration

The application uses MongoDB with Mongoose ODM. Default connection:
- **Database URL**: `mongodb://127.0.0.1:27017/karnataka-tourism`
- **Collection**: `contacts` (automatically created)

### Environment Variables (Optional)

You can set a custom MongoDB URL:
```bash
# For local MongoDB
export MONGODB_URI="mongodb://127.0.0.1:27017/karnataka-tourism"

# For MongoDB Atlas (cloud)
export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/karnataka-tourism"
```

## 📡 API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, I love your website!"
  }
  ```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your message! We'll get back to you soon.",
  "data": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "timestamp": "2026-04-28T10:30:00.000Z"
  }
}
```

### Admin Routes
- **GET** `/api/admin/messages` - View all submitted messages
- **GET** `/api/health` - Server and database health check

## 🎨 Features Overview

### Home Page
- Karnataka introduction with regional geography
- Featured tourist attractions
- Call-to-action buttons

### Navigation
- **Home**: Main landing page
- **Directions**: Browse by region → districts → places
- **Districts**: All districts with climate and famous places info
- **Tourist Places**: Filterable place categories with maps
- **Favorites**: Saved destinations
- **Contact**: Contact form with backend

### Tourist Places Categories
- 🏛️ **Historical**: Ancient temples, forts, monuments
- 🌄 **Nature**: Waterfalls, hills, scenic spots
- 🏖️ **Beaches**: Coastal destinations
- 🐾 **Wildlife**: National parks, sanctuaries
- 🛕 **Pilgrimage**: Religious sites, temples

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **APIs**: Google Maps Embed API
- **Styling**: Modern CSS with gradients and animations

## 📊 Database Schema

### Contact Collection
```javascript
{
  _id: ObjectId,
  name: String (required, max 100 chars),
  email: String (required, validated),
  message: String (required, max 1000 chars),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated),
  ip: String
}
```

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔒 Security Features

- Input validation (client and server-side)
- MongoDB injection protection via Mongoose
- CORS enabled for frontend-backend communication
- Error handling with user-friendly messages

## 📊 Data

The application includes data for:
- 31 Karnataka districts
- 20+ tourist places across 5 categories
- Detailed place descriptions and locations
- Google Maps integration for all places

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding more tourist places
- Improving the UI/UX
- Adding new features
- Fixing bugs

## 📄 License

This project is licensed under the MIT License - see the package.json file for details.

## 👨‍💻 Author

**KDlog**
- Designed and developed for Karnataka Tourism

## 🙏 Acknowledgments

- Karnataka Tourism Department for inspiration
- MongoDB and Mongoose communities
- Open source community for tools and libraries
- Emoji icons for visual enhancement

---

**Enjoy exploring Karnataka! 🗺️**