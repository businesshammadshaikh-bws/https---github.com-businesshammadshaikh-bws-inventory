
# Project Blueprint

## Overview

This document outlines the features, design, and development plan for the BWS Inventory management application. The goal is to create a modern, intuitive, and feature-rich inventory management system.

## Implemented Features & Design

*   **Firebase Backend Integration:**
    *   **Firebase Admin SDK:** The `firebase-admin` package has been installed and configured.
    *   **Firestore Connection:** The application is connected to a Firestore database.
    *   **Service Account:** Securely connected using a `serviceAccountKey.json` file and initialized in `src/lib/firebase.ts`.
    *   **REST APIs:** Created API endpoints for `/api/sales`, `/api/purchases`, and `/api/products` to handle creating (`POST`) and fetching (`GET`) data from Firestore with validation.

*   **Live Dashboard Integration:**
    *   **Real-time Data:** The main dashboard page now fetches and displays live data for sales, purchases, and products from the Firestore database.
    *   **Dynamic Components:** All dashboard components—including the sales chart, inventory summary, product details, and order lists—have been updated to render the live data, replacing all placeholder information.

*   **Product Management:**
    *   **Dynamic Product Page:** The main `/products` page now fetches and displays a real-time list of all products from the Firestore database.
    *   **Add Product Form:** A dedicated page at `/products/new` for adding new products.
    *   **API-based Submissions:** The form submits new product data to the `/api/products` endpoint, which includes server-side validation.

*   **Sales Management:**
    *   **Sales Page:** A dedicated page at `/sales` to view all sales orders.
    *   **Real-time Data:** The sales page fetches and displays data directly from the Firestore database via the API.
    *   **New Sale Dialog:** A modal dialog for creating new sales.
    *   **Backend Communication:** The new sale form submits data to the `/api/sales` endpoint.

*   **Purchases Management:**
    *   **Purchases Page:** A dedicated page at `/purchases` to view all purchase orders.
    *   **Real-time Data:** The purchases page fetches and displays data directly from the Firestore database via the API.
    *   **New Purchase Dialog:** A modal dialog for creating new purchases.
    *   **Backend Communication:** The new purchase form submits data to the `/api/purchases` endpoint.

*   **Comprehensive Dashboard Redesign:** The main dashboard has been completely overhauled with a responsive grid layout, providing a centralized and visually appealing overview of key inventory metrics.

*   **Modern & Premium UI/UX:**
    *   **Color Palette:** A new, modern color palette has been implemented, with primary colors `#1a1a2e`, `#16213e`, and accent color `#0f3460`.
    *   **Typography:** The 'Poppins' font has been integrated for a clean and expressive typographic style.
    *   **Visual Enhancements:** The application features a subtle noise texture background, refined spacing, and antialiased fonts to create a premium, tactile feel.

*   **Branding and Navigation:**
    *   **Logo Integration:** The BWS Inventory logo has been added to the sidebar for brand visibility.
    *   **Enhanced Sidebar:** The sidebar has been redesigned with a modern aesthetic, improved styling, and interactive hover effects. It now includes links for Dashboard, Sales, Purchases, Products, and Customers.

*   **Data Visualization:**
    *   **Sales Activity Chart:** A dynamic bar chart (`recharts`) has been added to visualize sales trends.
    *   **Inventory Summary:** Key metrics are calculated and displayed from live product data.

*   **UI Component Library:** A foundational set of UI components, including `Badge`, `Button`, `Card`, and `Table`, has been established.

*   **Error Resolution:**
    *   **Build Error Fix:** Resolved a critical `Module not found` error by creating a missing `utils.ts` file, ensuring the application builds successfully.
    *   **Firebase Init Fix:** Resolved an issue with reading the service account key by updating the Firebase initialization logic to import the JSON file directly.

*   **Project Structure:**
    *   **Centralized API:** All data mutations and fetching are handled through a consistent REST API layer.
    *   **Route Consolidation:** All primary application routes are grouped under the `/(dashboard)` path.
    *   **Simplified Access:** Authentication has been removed for streamlined development and direct access to the dashboard.
    *   **Centralized Layout:** The dashboard layout is integrated into the root layout, making it the application's main entry point.

## Development Plan

*   **Current Status:** The dashboard and all core features for managing products, sales, and purchases are now fully integrated with the Firebase backend, providing a real-time overview of the business.
*   **Next Steps:**
    1.  **Customers Page:**
        *   Create a new page and components for managing customers.
        *   Create an API endpoint (`/api/customers`) to handle creating and fetching customer data from Firestore.
    2.  **Warehouse Management:**
        *   Develop features for managing warehouse locations and tracking stock between them.
