# 🧾 Tip Calculator

A simple and intuitive React tip calculator app that helps you split bills and calculate tips with a friend.

## 📝 Description

This project is a coding challenge from [The Ultimate React Course](https://www.udemy.com/course/the-ultimate-react-course/) on Udemy. It demonstrates fundamental React concepts including:

- Component composition
- State management with `useState`
- Controlled components
- Props passing
- Event handling

## ✨ Features

- 💵 Enter bill amount
- 💯 Select tip percentage for yourself (10%, 15%, or 20%)
- 💯 Select tip percentage for your friend (10%, 15%, or 20%)
- 🧾 Automatic calculation of total bill including tips
- 🔴 Reset button to clear all values

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/tip-calculator.git
cd tip-calculator
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser

## 🏗️ Project Structure

```
src/
├── components/
│   ├── NumberInput.js      # Input for bill amount
│   ├── PercentInput.js     # Dropdown for tip percentage
│   ├── ResetButton.js      # Reset button
│   ├── TotalBill.js        # Display total calculation
│   └── components.css      # Component styles
├── App.js                  # Main app component
├── App.css                 # App styles
└── index.js                # Entry point
```

## 📦 Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder

### `npm test`

Launches the test runner in interactive watch mode

## 🎨 Technologies Used

- React 18
- Create React App
- CSS3

## 📚 Learning Objectives

This project helped reinforce:

- Creating reusable React components
- Managing state across multiple components
- Implementing controlled form inputs
- Passing data between parent and child components
- Event handling and state updates

## 👨‍💻 Author

Built as part of [The Ultimate React Course](https://www.udemy.com/course/the-ultimate-react-course/) by Jonas Schmedtmann

## 📄 License

This project is open source and available under the MIT License

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
