# The Global Kitchen API 
 
 
## Tech Stack 
- **Runtime:** Node.js (v18+)
- **Framework:** Express.js 
- **Database:** MongoDB (Local) 
- **Configuration:** ES Modules (package.json type: module)
 
## Features 
- **Layered Architecture:** I split the code into separate folders for Routes, Controllers, Services, and Models to keep it clean.
- **Asynchronous Code:** All database operations use `async/await` so the server never freezes or blocks.
- **Business Logic Validation:** The service layer handles a check to block any recipe with a negative or zero cooking time.
- **Schema Design:** Built using proper MongoDB types (Numbers for cooking times and real Dates for tracking when things are created). It also uses `trim` and `enum` constraints for clean data.
- **Indexing:** Added a database index on the `category` field so filtering recipes runs much faster.
- **Error Handling:** Added a global error handler to catch invalid IDs safely and return a clean 404 message instead of crashing the server.
 
 
## Installation & Setup 
1. Clone the repository: 
   ```bash 
   git clone [your-repo-url]