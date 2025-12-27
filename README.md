# Object-Oriented Product Display with SCSS

A modern, fully-featured product showcase demonstrating advanced JavaScript OOP concepts and SCSS styling techniques.

## 🎯 Project Overview

This project showcases a professional product display system built with:
- **Object-Oriented JavaScript** with inheritance and polymorphism
- **SCSS** features including variables, mixins, nesting, and functions
- **CSS Custom Properties** for dynamic theming
- **Responsive Design** for all screen sizes

## ✨ Features

### JavaScript OOP Concepts

#### 1. **Inheritance Hierarchy**
```
Product (Base Class)
├── DigitalProduct (Inherits from Product)
│   └── SubscriptionProduct (Multi-level inheritance)
└── PhysicalProduct (Inherits from Product)
```

#### 2. **Polymorphism**
- Each product type overrides the `render()` method with custom implementations
- Shared methods like `getPrice()` are inherited from the base class
- Type-specific methods demonstrate specialized behavior

#### 3. **Encapsulation**
- `ProductCatalog` class manages product collection
- Private methods like `generateId()` 
- Filtered product display functionality

### SCSS Features Demonstrated

#### 1. **Variables**
- Color variables
- Spacing system
- Border radius values
- Transition durations
- Shadow definitions

#### 2. **Mixins**
```scss
@mixin card-base { ... }
@mixin card-hover { ... }
@mixin flex-center { ... }
@mixin button-base { ... }
@mixin badge($bg-color) { ... }
```

#### 3. **Functions**
```scss
@function spacing($multiplier) { ... }
```

#### 4. **Nesting**
- BEM-style component nesting
- Pseudo-class nesting
- Media query nesting

#### 5. **CSS Custom Properties (Theming)**
Four themes included:
- 🌞 **Light Theme** - Clean and bright
- 🌙 **Dark Theme** - Easy on the eyes
- 🌊 **Ocean Theme** - Calm teal colors
- 🌅 **Sunset Theme** - Warm orange tones

## 📁 Project Structure

```
Task-8/
├── index.html          # HTML structure
├── app.js             # JavaScript OOP logic
├── styles.scss        # SCSS source with variables, mixins, functions
├── styles.css         # Compiled CSS
└── README.md          # This file
```

## 🎨 Product Types

### 1. Digital Products
- File size and format information
- Instant download functionality
- Blue accent color

### 2. Physical Products
- Weight and dimensions
- Stock availability status
- Green accent color
- Disabled state for out-of-stock items

### 3. Subscription Products
- Monthly billing information
- Feature list
- Recurring payment indicator
- Yellow/amber accent color

## 🔧 SCSS Compilation

If you have SCSS compiler installed:

```bash
# Watch mode
sass --watch styles.scss:styles.css

# Single compilation
sass styles.scss styles.css
```

Or use online tools like [SassMeister](https://www.sassmeister.com/)

## 💡 Key Learning Points

### JavaScript OOP
1. **Class-based inheritance** using `extends` keyword
2. **Super constructor** calling with `super()`
3. **Method overriding** for polymorphic behavior
4. **Encapsulation** with class methods and properties
5. **Multi-level inheritance** (Product → DigitalProduct → SubscriptionProduct)

### SCSS
1. **Variables** for consistent design tokens
2. **Mixins** for reusable style patterns
3. **Functions** for dynamic value calculation
4. **Nesting** for organized, readable styles
5. **Parametric mixins** for flexible components

### CSS
1. **Custom properties** for theme switching
2. **CSS Grid** for responsive layouts
3. **Flexbox** for component alignment
4. **Transitions** for smooth animations
5. **Box shadows** and hover effects

## 🎯 Skills Demonstrated

✅ JavaScript ES6+ Classes and Inheritance  
✅ Object-Oriented Programming Principles  
✅ SCSS Variables, Mixins, and Functions  
✅ SCSS Nesting and Organization  
✅ CSS Custom Properties for Theming  
✅ Responsive Grid Layouts  
✅ Interactive Filtering System  
✅ Dynamic DOM Manipulation  
✅ Event Handling  
✅ BEM Methodology  

## 🚀 How to Use

1. **Open the Project**
   - Simply open `index.html` in a modern browser

2. **Switch Themes**
   - Use the theme selector dropdown in the header

3. **Filter Products**
   - Click filter buttons to view specific product categories

4. **Explore Products**
   - Hover over cards to see interactive effects
   - Notice different badges and colors for each product type

## 📱 Responsive Design

The layout adapts to different screen sizes:
- **Desktop**: Multi-column grid layout
- **Tablet**: 2-column layout
- **Mobile**: Single column with full-width cards

## 🎓 Educational Value

This project demonstrates:
- Real-world application of OOP principles
- Professional SCSS architecture
- Modern CSS techniques
- Component-based design
- Scalable code organization

## 🔮 Future Enhancements

Potential additions:
- Shopping cart functionality
- Product search
- Sorting options
- Product detail modals
- User reviews and ratings
- Wishlist feature
- Price filtering

---

**Built with ❤️ using Object-Oriented JavaScript & SCSS**
