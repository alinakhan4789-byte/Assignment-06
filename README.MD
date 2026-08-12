# Assignment 06 
This project is a bella vista restaurant website . included enpoints home, menu, about and contact. I have used node.js http, fs and path modules to implement the backend functionality. 

## Technologies used 
- HTML
- CSS
- Javascript
- nodejs

## What this project does

This project shows a mini website with pages like:
- Home
- About
- Contact
- Menu

When someone opens the website in the browser, the server sends the correct page for each link.

## What I learned from this project

I learned how to:
- create a basic server using Node.js
- read HTML files from the project folder
- connect CSS to the website
- show a 404 page when a page is not found

## Project files

- server.mjs - this is the main server file
- public/style.css - this file contains the styling for the website
- routes/ - this folder contains all the HTML pages

## How the Server Works

The server is created using Node.js's built-in http module. Incoming requests are handled by checking the request URL and HTTP method.

The fs.readFile()  reads and returns the HTML file according to the routes defined. The CSS route returns the stylesheet with the appropriate Content type.

file path are created using .join()  function inside the  path module.

Each fs.readFile() operation checks its error parameter. If the requested file cannot be read, the server responds with HTTP status code 500 and an error message. Successful file requests return HTTP status code 200.

## Error Handling

File-reading errors are handled inside the fs.readFile() callbacks. This prevents the server from attempting to send invalid or undefined file data when a file cannot be read.

## How to run this project

1. Open your terminal
2. Go to the project folder
3. Run this command:

node server.mjs

4. Open your browser and visit:

http://127.0.0.1:3000




