# React African store — Product completion

Aim: To build a react eccommerce app for my moms buisness.

STack: React + Javascript, Material UI, Vite, Firebase & Firestore.

DEMO LINK: https://bima-foods.web.app

I was able to learn the basics of react. its a library for builidng ui applications. etc. Components building, passign props, hooks states etc.

I built the floowing

App: The root that renders its children below

Products: Displays the list of products from a json. Handles add to cart Logic

Cart: Displays the cart list (added from products all passed from app) also handles modifying the cart. like adding and removing items. When user is logged out, it uses local host, when logged in override everything and use the database (retrive from firestore)

Navbar: Handles the search funtion and input, the cart icon and badge(no of items in cart — passed down as a prop). Navigation is done by react router.

Login: Handles user login. Form is validated on the frontend using react-hook-form library.

Register:Handles user registration. Also validated frontend.

Checkout:Handles user checkout process, provides a form (validated frontend) then cart data is also passed via prop. then on form completion —→ Nothing happens wahoo.

Summary: its an attempt to make an ecommerce app to handle business funtions. Is it perfect no. Did i finish it? Yes in the sense that i had to remove some funtions for this base completiong.

Ways to improve: I will rebuild it soon (got some stuff to do before coming back) with React + Typescript, Mongodb database, Node.js or express, Next js. maybe bootstrap or tailwind with some other ui library to help it look good and provide resuable tools.

- So instead of loading from json, user will have like a special admin route, when logged in. Can add products to the db (separate) set from stock to no stock etc.
- Then form validation will be frontend and backend — to teach me proper security practices.
- then better responsiveness overall.
- Cleaner code. I messed up error naming, worked on too many things at once. no separation of concerns, no proper planning etc. I just jumped into code.
