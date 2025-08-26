# Luxury Hotel Website

A modern, responsive hotel website built with HTML, CSS, JavaScript, and Bootstrap 5. This website features a beautiful design with full functionality including room booking, contact forms, and dynamic filtering.

## 🌟 Features

### Pages
- **Home Page**: Hero carousel, about section, room previews, amenities, gallery, and contact info
- **Rooms Page**: Dynamic room filtering by category (Single, Double, Suite) with detailed room information
- **Booking Page**: Complete booking form with validation and booking confirmation modal
- **Contact Page**: Contact form with Google Maps integration

### Design Features
- ✅ Fully responsive design for desktop, tablet, and mobile
- ✅ Modern Bootstrap 5 styling with custom CSS
- ✅ Sticky navigation bar
- ✅ Image carousel on home page
- ✅ Smooth scrolling navigation
- ✅ Hover effects and animations
- ✅ Professional color scheme and typography

### JavaScript Functionality
- ✅ **Form Validation**: Real-time validation for booking and contact forms
- ✅ **Room Filtering**: Dynamic filtering by room category with smooth animations
- ✅ **Booking System**: Complete booking form with date validation and pricing calculation
- ✅ **Modal Popups**: Booking confirmation and contact success modals
- ✅ **Scroll Animations**: Elements animate as they come into view
- ✅ **Smooth Scrolling**: Navigation links smoothly scroll to sections

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. Download or clone all files to your local directory
2. Ensure all files are in the same folder:
   - `index.html` (Home page)
   - `rooms.html` (Rooms page)
   - `booking.html` (Booking page)
   - `contact.html` (Contact page)
   - `styles.css` (Styling)
   - `script.js` (JavaScript functionality)
   - `1.jpg` through `10.jpg` (Hotel images)

### Running the Website
1. Open `index.html` in your web browser
2. Navigate through the website using the navigation menu
3. Test all functionality:
   - Room filtering on the Rooms page
   - Booking form validation on the Booking page
   - Contact form on the Contact page

## 📱 Responsive Design

The website is fully responsive and works perfectly on:
- **Desktop**: Full layout with all features
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Mobile-first design with touch-friendly interface

## 🎨 Customization

### Colors
The website uses CSS custom properties for easy color customization. Edit the `:root` section in `styles.css`:

```css
:root {
    --primary-color: #0d6efd;
    --secondary-color: #6c757d;
    --success-color: #198754;
    --warning-color: #ffc107;
    --danger-color: #dc3545;
    --light-color: #f8f9fa;
    --dark-color: #212529;
}
```

### Images
Replace the numbered images (1.jpg through 10.jpg) with your own hotel images. The website uses these images in:
- Hero carousel (1.jpg, 2.jpg, 3.jpg)
- About section (4.jpg)
- Room cards (5.jpg, 6.jpg, 7.jpg)
- Gallery section (8.jpg, 9.jpg, 10.jpg)

### Content
Edit the HTML files to customize:
- Hotel name and branding
- Room descriptions and pricing
- Contact information
- Amenities and features

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Modern JavaScript with async/await
- **Bootstrap 5**: Responsive framework
- **Font Awesome**: Icons

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- Optimized images
- Minified CSS and JavaScript (recommended for production)
- Lazy loading for images
- Smooth animations with CSS transforms

## 📋 Form Validation

### Booking Form Validation
- Required field validation
- Email format validation
- Phone number validation
- Date validation (check-in must be future, check-out must be after check-in)
- Real-time validation feedback

### Contact Form Validation
- Required field validation
- Email format validation
- Name length validation
- Real-time validation feedback

## 🎯 Room Filtering

The Rooms page features dynamic filtering:
- **All Rooms**: Shows all available rooms
- **Single Rooms**: Filters to single occupancy rooms
- **Double Rooms**: Filters to double occupancy rooms
- **Suites**: Filters to luxury suites

Each filter button smoothly animates the room cards in and out of view.

## 📞 Contact Features

### Contact Information
- Address with map integration
- Phone number
- Email address
- Operating hours
- Social media links

### Google Maps Integration
The contact page includes an embedded Google Maps iframe. To customize:
1. Go to Google Maps
2. Search for your hotel location
3. Click "Share" and select "Embed a map"
4. Copy the iframe code and replace the existing one in `contact.html`

## 🎨 Animation Features

### Scroll Animations
- Elements fade in as they enter the viewport
- Cards animate with hover effects
- Smooth transitions throughout the site

### Interactive Elements
- Button hover effects
- Form field focus states
- Modal animations
- Loading animations for form submissions

## 🔒 Security Features

### Form Security
- Client-side validation for user experience
- Input sanitization
- XSS prevention through proper HTML encoding

### Best Practices
- No sensitive data stored in client-side code
- Secure form handling (backend implementation required for production)

## 📈 SEO Features

### Meta Tags
- Proper title tags for each page
- Meta descriptions
- Viewport meta tag for mobile optimization

### Semantic HTML
- Proper heading hierarchy (H1, H2, H3, etc.)
- Semantic elements (nav, section, article, etc.)
- Alt text for images

## 🚀 Deployment

### Local Development
Simply open `index.html` in a web browser for local development.

### Web Server Deployment
For production deployment:
1. Upload all files to your web server
2. Ensure all file paths are correct
3. Test all functionality on the live server
4. Consider implementing a backend for form processing

### Recommended Hosting
- GitHub Pages (free)
- Netlify (free tier available)
- Vercel (free tier available)
- Traditional web hosting

## 🐛 Troubleshooting

### Common Issues
1. **Images not loading**: Ensure all image files are in the same directory
2. **JavaScript not working**: Check browser console for errors
3. **Forms not submitting**: Ensure all required fields are filled
4. **Responsive issues**: Test on different screen sizes

### Browser Compatibility
If experiencing issues in older browsers:
- Consider adding polyfills for modern JavaScript features
- Test thoroughly in target browsers
- Consider using a transpiler like Babel

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions:
- Create an issue in the repository
- Contact the development team
- Check the troubleshooting section above

---

**Enjoy your luxury hotel website! 🏨✨** 