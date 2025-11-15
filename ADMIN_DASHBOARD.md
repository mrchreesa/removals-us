# Admin Dashboard Documentation

## Overview

The admin dashboard provides a comprehensive interface to manage and view all bookings stored in MongoDB.

## Access

Visit: `http://localhost:3000/admin`

## Features

### 1. Dashboard Home (`/admin`)

-   **Quick Stats Overview**
    -   Total bookings count
    -   Pending bookings count
    -   Completed bookings count
    -   Total revenue calculation
-   **Quick Actions**
    -   Direct links to view all bookings
    -   Filter pending bookings
    -   Return to main website

### 2. Bookings Management (`/admin/bookings`)

#### Statistics Cards

-   **Total Bookings**: Complete count of all bookings
-   **Pending**: Number of bookings awaiting confirmation
-   **Completed**: Number of finished bookings
-   **Total Revenue**: Sum of all booking amounts

#### Filtering & Search

-   **Search**: Filter by customer name, email, or phone number
-   **Service Type**: Filter by Courier or Home Removals
-   **Status**: Filter by Pending, Confirmed, Completed, or Cancelled
-   **Clear Filters**: Reset all filters to default

#### Bookings Table

Displays comprehensive booking information:

-   Customer details (name, email, phone)
-   Service type badge
-   Booking date and creation timestamp
-   Pickup and delivery locations
-   Current status with color coding
-   Total amount
-   Quick action buttons

#### Booking Details Modal

Click "View" on any booking to see:

-   **Status Management**: Quick update buttons for all status types
-   **Customer Information**: Full contact details
-   **Location Details**: Complete pickup/delivery information with floor and lift details
-   **Service-Specific Details**:
    -   **Courier**: Items list, moving date/time, additional help
    -   **Home Removals**: Duration, number of movers, time slots
-   **Special Instructions**: Customer notes and requirements
-   **Pricing Breakdown**: Itemized costs including:
    -   Base rates
    -   Floor charges
    -   Distance charges
    -   Parking charges
    -   Additional services
    -   VAT (for removals)
    -   Total amount
-   **Metadata**: Booking ID and creation timestamp

#### Actions

-   **View**: Open detailed booking modal
-   **Delete**: Remove booking (with confirmation)
-   **Update Status**: Change booking status directly from modal

## Status Types

1. **Pending** (Yellow): New bookings awaiting confirmation
2. **Confirmed** (Blue): Bookings that have been accepted
3. **Completed** (Green): Finished bookings
4. **Cancelled** (Red): Cancelled bookings

## API Integration

The dashboard uses the MongoDB API endpoint:

-   **GET** `/api/bookings-mongo` - Fetch all bookings
-   **GET** `/api/bookings-mongo?id={id}` - Fetch specific booking
-   **PATCH** `/api/bookings-mongo?id={id}` - Update booking status
-   **DELETE** `/api/bookings-mongo?id={id}` - Delete booking

## Responsive Design

The dashboard is fully responsive and works on:

-   Desktop (optimal experience)
-   Tablet (adjusted layout)
-   Mobile (stacked layout)

## Color Coding

### Service Types

-   **Courier**: Purple badge
-   **Home Removals**: Indigo badge

### Status

-   **Pending**: Yellow
-   **Confirmed**: Blue
-   **Completed**: Green
-   **Cancelled**: Red

## Data Displayed

### For Courier Bookings

-   Selected items with quantities
-   Moving date and time
-   Additional help requirements
-   Parking information
-   Floor and lift details
-   Route distance

### For Home Removal Bookings

-   Duration (hours)
-   Number of movers (men)
-   Date and time slot
-   Exact time if specified
-   Floor and lift details
-   Parking information
-   Route distance
-   VAT breakdown

## Security Note

⚠️ **Important**: This admin dashboard does not currently have authentication. For production use, you should:

1. Add authentication (e.g., NextAuth.js)
2. Implement role-based access control
3. Add middleware to protect admin routes
4. Set up proper session management

## Future Enhancements

Potential features to add:

-   [ ] Authentication & Authorization
-   [ ] Export bookings to CSV/PDF
-   [ ] Email notifications
-   [ ] Calendar view for bookings
-   [ ] Analytics and reporting
-   [ ] Booking notes/comments
-   [ ] Customer management
-   [ ] Print booking details
-   [ ] Bulk actions (status updates, delete)
-   [ ] Advanced filtering (date ranges, location search)
-   [ ] Real-time updates with WebSockets
