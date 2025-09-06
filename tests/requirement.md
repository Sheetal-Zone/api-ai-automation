# Login Page Test Requirements

## Overview
This document defines the test scenarios for the **Login Page** of a Node 14 Express application.  
The tests validate functionality, error handling, and responsive design across desktop and mobile viewports.

---

## Test Cases

### **TC01 - Page Load**
- **Description:** Verify that the login page loads successfully.
- **Viewport:** Desktop & Mobile
- **Steps:**
  1. Navigate to `/login`.
- **Expected Result:** The login page is visible.

---

### **TC02 - Valid Login (Desktop)**
- **Description:** User logs in with correct credentials.
- **Viewport:** Desktop
- **Steps:**
  1. Navigate to `/login`.
  2. Enter username: `testuser`.
  3. Enter password: `password123`.
  4. Click the `Login` button.
- **Expected Result:** The user is redirected to the dashboard.

---

### **TC03 - Invalid Login (Mobile)**
- **Description:** User enters incorrect credentials.
- **Viewport:** Mobile
- **Steps:**
  1. Navigate to `/login`.
  2. Enter username: `wronguser`.
  3. Enter password: `wrongpass`.
  4. Click the `Login` button.
- **Expected Result:** An error message is displayed.

---

### **TC04 - Responsive Design**
- **Description:** Ensure the login page adapts correctly to different screen sizes.
- **Viewport:** Desktop & Mobile
- **Steps:**
  1. Navigate to `/login`.
- **Expected Result:** The page layout is responsive on both desktop and mobile.
