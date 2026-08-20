# Image Gallery
Modern responsive image gallery built with React and Tailwind CSS, featuring API-based image fetching, pagination, slider navigation, thumbnails, loading states, error handling and responsive UI.


# Demo


https://github.com/user-attachments/assets/e4b9a6de-0c4b-4b45-8a62-01d6b37a1e4f




When images not found:
<img width="1339" height="624" alt="image" src="https://github.com/user-attachments/assets/4e3aa625-70ef-4482-9ddc-713a2d94e1bf" />

## Features

* Image slider with previous/next navigation
* Thumbnail navigation to quickly jump to any image using thumbnails
* API-based image fetching
* Pagination to browse different pages of images fetched from the API
* Loading, empty and error states
* Responsive UI
* Dark-themed modern design
  
## Tech Stack

* React
* JavaScript
* Tailwind CSS
* React Icons
* Fetch API
* Lorem Picsum API

## Run Locally

```bash
npm install
npm run dev
```

## Usage

```jsx
<ImageSlider
  url="https://picsum.photos/v2/list"
  limit={10}
  page={2}
/>
```

## Key Concepts

This project demonstrates several important React concepts:

* `useState` for managing images, loading, errors, slides, and pagination.
* `useEffect` for fetching data when the API URL or page changes.
* Controlled state-based slider navigation.
* Dynamic rendering using `.map()`.
* Conditional rendering for loading, error, and empty states.
* API integration using the native `fetch()` API.
* Responsive layouts using Tailwind CSS.
* Reusable component design through configurable props.

