# Architecture

### Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
The way the Express HTML and Javascript frontend for the main website is layed out is much different than the Angular approach of the SPA site on the admin website. The Express site seperates controller, routing, and view logic into seperate files and uses templates to create the view. Angular is composed of reusable components that can be reused to create a layout and contains all the routing logic in a single file.
### Why did the backend use a NoSQL MongoDB database?
Using a NoSQL database allows for increased speed and efficiency. It also makes it easier to use json objects in the database which saves time on converting data that is sent and received through the API layer.

# Functionality

### How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?
Javasccript is a full programming language that can create logic and applications with various functions and varaibles. JSON is a text format that is used to store data and make the data easily readable in a clear and consistent format. JSON is used to pass data objects between the frontend and the backend through various api calls.
### Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.
Early on in the process I created the scaffolding for the frontend site with hard coded data. I refactored this later on to use data that is fetched from the backend databases. The benefit of this is that it makes the frontend layout more versatile and allows us to change the datawithout having to touch the frontend code.
# Testing

### Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.
We create methods that are able to be called to send CRUD requests to different endpoints on the backend. For example, we have a method the makes a fetch request to the trips endpoint that will query the database for trips and return all the trips to the frontend for display. The various endpoints simply tell the api what information it is requesting from the database. The security uses jwt tokens that are verified by the api to ensure that we have the permissions to access the data we are requesting.
# Reflection

### How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?
This course helped me gain a better understanding of both the frontend and backend of a website and creating and using an api layer to communicate between the two. Learning how to create a fullstack website will be beneficial in making me more marketable. Being a full stack developer means I can work in frontend development and backend development which is more desirale to an employer than someone who can only work with one or the other.
