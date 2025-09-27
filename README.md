# Klass Band Website

Official website for Klass, the authentic Haitian kompa band. This comprehensive platform includes a public website, admin management system, and e-commerce shop.

## 🎵 Features

### Public Website
- **Modern Design**: Clean, responsive design using Tailwind CSS
- **Multiple Pages**: 
  - Home page with hero section and overview
  - About page with band story and members
  - Music page with albums and streaming links
  - Tour page with upcoming shows and ticket links
  - Gallery page with concert photos and videos
  - **NEW: Shop page** with official merchandise
  - Enhanced booking page with improved form design
- **Interactive Elements**: 
  - Alpine.js for dynamic functionality
  - Image lightbox gallery
  - Mobile-responsive navigation
  - Form validation and submission handling
- **Haitian Heritage**: Color scheme inspired by the Haitian flag (red, blue, gold)

### 🛡️ Admin Management System
- **Secure Login**: Protected admin access with authentication
- **Dashboard Analytics**: Real-time website stats and visitor tracking
- **Booking Management**: View, approve, and manage all booking requests
- **Gallery Management**: Add, delete, and organize concert photos
- **Tour Management**: Full control over tour dates and schedule
- **Content Management**: Edit website content and band information
- **Analytics**: Detailed visitor analytics and performance metrics

### 🛒 E-Commerce Shop
- **Official Merchandise**: T-shirts, hoodies, accessories, and music
- **Stripe Integration**: Secure payment processing
- **Shopping Cart**: Full cart functionality with quantity management
- **Product Categories**: Organized by apparel, accessories, and music
- **Responsive Design**: Mobile-optimized shopping experience

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd klassbyzewo
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   
   If you encounter permission errors, try:
   ```bash
   sudo chown -R $(whoami) ~/.npm
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
klassbyzewo/
├── pages/                    # HTML pages
│   ├── index.html           # Home page
│   ├── about.html           # About the band
│   ├── music.html           # Music and albums
│   ├── tour.html            # Tour dates and shows
│   ├── gallery.html         # Photo and video gallery
│   ├── shop.html            # 🛒 E-commerce shop
│   ├── booking.html         # Enhanced booking form
│   ├── admin-login.html     # 🛡️ Admin login page
│   └── admin-dashboard.html # 🛡️ Admin management system
├── src/                     # Source files
│   ├── input.css            # Tailwind CSS input file
│   └── components/          # Reusable components
├── assets/                  # Images and media files
├── dist/                    # Built CSS files
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind configuration
└── README.md               # This file
```

## 🛡️ Admin Access

### Login Credentials
- **URL**: `/admin-login.html`
- **Username**: `klassadmin`
- **Password**: `Kompa2024!`
- **Hidden Access**: Click the small dot (.) in the footer of any page

### Admin Features
- **Dashboard**: Analytics, visitor stats, and activity feed
- **Booking Management**: View and manage all booking requests
- **Tour Management**: Add, edit, and delete tour dates
- **Gallery Management**: Upload and organize concert photos
- **Content Management**: Edit website content
- **Analytics**: Detailed visitor tracking and performance metrics
- **Security**: Session management and login attempt logging

## 🛒 E-Commerce Setup

### Stripe Integration
The shop uses Stripe for secure payment processing. To activate:

1. **Get Stripe Keys**:
   - Sign up at [stripe.com](https://stripe.com)
   - Get your publishable and secret keys

2. **Update Configuration**:
   ```javascript
   // In shop.html, replace the test key:
   const stripe = Stripe('pk_live_your_actual_publishable_key_here');
   ```

3. **Backend Setup** (required for production):
   - Set up a backend service to handle checkout sessions
   - Configure webhook endpoints for payment confirmation
   - Update the checkout function to make real API calls

### Product Management
Products are currently stored in the frontend JavaScript. For production:
- Implement a product management system in the admin panel
- Connect to a database for product storage
- Add inventory management

## 🎨 Customization

### Colors
The website uses a Haitian-inspired color palette:
- **Haiti Red**: #D71518
- **Haiti Blue**: #00209F  
- **Gold**: #FFD700

### Adding Content

#### Tour Dates
Edit `pages/tour.html` to add new tour dates in the "Upcoming Shows" section.

#### Music Albums
Update `pages/music.html` to add new albums and streaming links.

#### Gallery Photos
Modify the photo array in `pages/gallery.html` to add new concert photos.

#### Band Information
Update `pages/about.html` with current band member information and story.

### Social Media Links
Update social media links in the footer of each page to point to actual band profiles.

## 🛠 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build CSS for production
- `npm start` - Alias for npm run dev

## 📧 Contact Integration

The booking form is currently set up with client-side validation. To make it functional:

1. Set up a backend service (Node.js, PHP, etc.)
2. Update the form submission in `pages/booking.html`
3. Configure email delivery (SendGrid, Mailgun, etc.)

## 🌟 Features to Add

- [ ] Content Management System integration
- [ ] Real photo uploads for gallery
- [ ] Event calendar integration
- [ ] Newsletter signup functionality
- [ ] Social media feed integration
- [ ] Multi-language support (Haitian Creole, French, English)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

This website was created for Klass band. For updates and modifications, please contact the band management.

## 📄 License

© 2024 Klass. All rights reserved.

---

*Made with ❤️ for Haitian music and culture*