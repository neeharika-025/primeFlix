# Trendify - Movie Streaming Platform

A Netflix-style movie streaming web application built with React. Browse trending movies, discover originals, search for your favorites, and view detailed information about each movie.

## 🎬 Features

- **User Authentication**: Secure login system with JWT token authentication
- **Home Page**:
  - Dynamic hero banner with random original movie
  - Trending Now movies carousel
  - Top Rated movies carousel
  - Originals movies carousel
- **Popular Movies**: Browse popular movies with pagination
- **Search Movies**: Search functionality with pagination
- **Movie Details**: Comprehensive movie information including:
  - Runtime, release date, and rating
  - Genres and available languages
  - Budget and vote count
  - Similar movie recommendations
- **Account Management**: View profile and logout
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Protected Routes**: Authentication-based route protection

## 🚀 Technologies Used

- **React 18**: UI library
- **React Router DOM v6**: Client-side routing
- **React Slick**: Carousel/slider functionality
- **js-cookie**: Cookie management for authentication
- **date-fns**: Date formatting
- **react-icons**: Icon library
- **react-loader-spinner**: Loading indicators
- **CSS3**: Custom styling with responsive design

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Trendify
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 Login Credentials

You can use any of the following credentials to login:

| Username | Password      |
| -------- | ------------- |
| rahul    | rahul@2021    |
| aakash   | sky@007       |
| agastya  | myth#789      |
| advika   | world@5       |
| binita   | modest\*6     |
| chetan   | vigor$life    |
| deepak   | lightstar@1   |
| harshad  | joy@85        |
| kapil    | moon$008      |
| shravya  | musical#stone |
| saira    | princess@9    |

## 📁 Project Structure

```
Trendify/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Account/
│   │   │   ├── Account.jsx
│   │   │   └── Account.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── LoaderComponent/
│   │   │   ├── LoaderComponent.jsx
│   │   │   └── LoaderComponent.css
│   │   ├── Login/
│   │   │   ├── Login.jsx
│   │   │   └── Login.css
│   │   ├── MovieCard/
│   │   │   ├── MovieCard.jsx
│   │   │   └── MovieCard.css
│   │   ├── MovieDetails/
│   │   │   ├── MovieDetails.jsx
│   │   │   └── MovieDetails.css
│   │   ├── NotFound/
│   │   │   ├── NotFound.jsx
│   │   │   └── NotFound.css
│   │   ├── Popular/
│   │   │   ├── Popular.jsx
│   │   │   └── Popular.css
│   │   ├── ProtectedRoute/
│   │   │   └── ProtectedRoute.jsx
│   │   └── Search/
│   │       ├── Search.jsx
│   │       └── Search.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## 🎨 Key Components

### Authentication

- **Login**: JWT-based authentication with error handling
- **ProtectedRoute**: HOC for route protection

### Layout Components

- **Header**: Navigation bar with responsive menu
- **Footer**: Social media links
- **LoaderComponent**: Loading spinner

### Feature Components

- **Home**: Hero banner with multiple movie carousels
- **Popular**: Grid view with pagination
- **Search**: Search functionality with pagination
- **MovieDetails**: Detailed movie information
- **Account**: User profile display
- **NotFound**: 404 error page

## 🔌 API Integration

The application uses the following APIs:

- Login: `POST https://apis.ccbp.in/login`
- Trending Movies: `GET https://apis.ccbp.in/movies-app/trending-movies`
- Top Rated Movies: `GET https://apis.ccbp.in/movies-app/top-rated-movies`
- Originals: `GET https://apis.ccbp.in/movies-app/originals`
- Popular Movies: `GET https://apis.ccbp.in/movies-app/popular-movies`
- Movie Details: `GET https://apis.ccbp.in/movies-app/movies/{id}`
- Search Movies: `GET https://apis.ccbp.in/movies-app/movies-search?search={query}`

All protected endpoints require JWT authentication via Bearer token in headers.

## 📱 Responsive Design

The application is fully responsive with breakpoints for:

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎯 Features Implementation

### Pagination

- Custom pagination component
- Page number display
- Previous/Next navigation
- Responsive design

### Sliders

- React Slick for carousels
- Custom arrow buttons
- Responsive slide counts
- Smooth transitions

### Error Handling

- API failure views
- Try again functionality
- No results display
- 404 page

## 🛠️ Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder

### `npm test`

Launches the test runner in interactive watch mode

### `npm run eject`

Ejects from Create React App (one-way operation)

## 🎨 Design Features

- Netflix-inspired dark theme
- Smooth animations and transitions
- Hover effects on interactive elements
- Card-based layouts
- Gradient backgrounds
- Custom scrollbars

## 🔒 Security

- JWT token stored in cookies
- Protected routes for authenticated users
- Automatic redirect on authentication state change
- Token expiration handling

## 🌟 Best Practices

- Functional components with hooks
- Component reusability
- Clean code structure
- Semantic HTML
- Accessible UI elements
- Mobile-first responsive design
- Optimized images
- Error boundaries

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Built with ❤️ by GitHub Copilot

## 🙏 Acknowledgments

- Movie data provided by CCBP APIs
- Icons from react-icons
- Slider functionality from react-slick
- Loading animations from react-loader-spinner
