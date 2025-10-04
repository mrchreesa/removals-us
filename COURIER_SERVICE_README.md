# Courier Service Page

## Overview

This courier service page implements a comprehensive multi-step form that allows users to request moving and courier services. The page is designed to match the provided mockups with a modern, user-friendly interface.

## Features

### Step 1: Item Selection

-   **Search functionality**: Users can type in custom items
-   **Category-based selection**: Pre-defined categories including:
    -   Sofas
    -   Wardrobes
    -   Boxes
    -   Beds & Mattresses
    -   Tables
    -   Televisions
    -   Clothing
    -   Chairs
-   **Expandable categories**: Each category contains specific items
-   **Quantity management**: Users can add/remove items and adjust quantities
-   **Custom items**: "Add Your Own Item" functionality

### Step 2: Location Details

-   **Pickup location**: Address input with validation
-   **Delivery location**: Address input with validation
-   **Floor selection**: Dropdown for both pickup and delivery floors
-   **Extra stops**: Option to add additional stops (placeholder for future implementation)

### Step 3: Contact & Details

-   **Contact information**: Name, email, phone number
-   **Moving details**: Preferred date and time
-   **Special instructions**: Textarea for additional requirements

## Files Created/Modified

### New Files

1. `src/data/moving-items-seed.tsx` - Data structure for moving items and categories
2. `src/components/shared/form/courier-service-form.tsx` - Main form component
3. `src/components/sections/courier-service/courier-service.tsx` - Section wrapper component
4. `src/app/assets/css/courier-service-form.css` - Styling for the form

### Modified Files

1. `src/app/courier-services/page.tsx` - Updated to use the new courier service component
2. `src/components/shared/button/main-btn.tsx` - Enhanced to support button functionality
3. `src/app/layout.tsx` - Added CSS import
4. `src/app/globals.css` - Added section-specific styles

## Design Features

-   **Multi-step form**: Progress indicator showing current step
-   **Responsive design**: Mobile-friendly layout
-   **Modern UI**: Clean, card-based design with hover effects
-   **Interactive elements**: Expandable categories, quantity controls
-   **Form validation**: Required field validation with error messages
-   **Color scheme**: Blue-based theme matching the mockups

## Usage

To access the courier service page, navigate to `/courier-services` in your application.

## Technical Implementation

-   **React Hook Form**: For form state management and validation
-   **TypeScript**: Full type safety throughout the application
-   **CSS Grid**: For responsive item category layout
-   **Bootstrap**: For grid system and basic styling
-   **Line Awesome Icons**: For icons throughout the interface

## Form Flow

1. **Items Selection**: User selects items to move
2. **Location Input**: User provides pickup and delivery addresses
3. **Contact Details**: User fills in contact information and preferences
4. **Submission**: Form data is collected and can be processed

## Responsive Breakpoints

-   **Desktop**: Full multi-column layout
-   **Tablet**: Adapted grid with 2 columns
-   **Mobile**: Single column layout with optimized touch targets

## Future Enhancements

-   Address autocomplete integration
-   Real-time price calculation
-   Email notification system
-   Payment gateway integration
-   Admin dashboard for managing requests
