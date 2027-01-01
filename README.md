# SpendWise – Expense Tracker

SpendWise is a responsive expense tracking web application that helps users record income and expenses, monitor their balance, and view recent transactions.

I built this project to practise my JavaScript skills while creating something useful for everyday financial management.

# Live Demo

https://khairi-coder.github.io/Expense-tracker/

# Features

* Add income and expense transactions.
* Enter a transaction description, amount, category and date.
* View total income and total expenses.
* Automatically calculate the available balance.
* View recently added transactions.
* Navigate between the home, dashboard and transaction sections.
* Responsive sidebar navigation.
* Display monetary values in Nigerian naira (₦).

# Technologies Used

* HTML
* Tailwind CSS
* JavaScript
* Vite

# How It Works

Users can add a transaction through the transaction form. After submitting the form, the application stores the transaction in a JavaScript array.

The dashboard then updates the income, expenses and available balance automatically.

Available Balance = Total Income − Total Expenses

# Installation

To run the project locally:

1. Clone the repository.

git clone https://github.com/khairi-coder/Expense-tracker.git

2. Open the project folder.

cd Expense-tracker

3. Install the dependencies.

npm install

4. Start the development server.

npm run dev

5. Open the local URL displayed in the terminal.

# What I Learned

While building this project, I practised:

* JavaScript variables and functions.
* DOM manipulation.
* Event listeners.
* Arrays and objects.
* Array methods such as forEach().
* Form handling and user input.
* Conditional statements.
* Currency formatting using Intl.NumberFormat.
* Responsive design with Tailwind CSS.
* Deploying a web application.

# Challenges

One of the challenges I faced was updating the dashboard whenever a new transaction was added. Which am hoping to update it now it still under development.

I also worked on making the sidebar responsive and resolving deployment issues with Vite and GitHub Pages. Which I had to learn how addevent listener works.

# Future Improvements

* Add persistent storage using localStorage.
* Allow users to edit transactions.
* Allow users to delete transactions.
* Add transaction filtering.
* Include spending charts and summaries.
* Improve input validation.

# AI Assistance

I used ChatGPT and Claude for learning support, debugging and project guidance during development.

# Author

Khairi

# Repository

https://github.com/khairi-coder/Expense-tracker
