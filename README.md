# Turners Car Insurance API
Backend APIs for the insurance quote process, built with Node.js, Express and Jest using TDD.

## Contributors
- Johannesc@missionreadyhq.com
- Nikhilk@missionreadyhq.com
- Jimsonp@missionreadyhq.com


## How to use

**Install**
npm install


**Run tests**
npm test


**Start the server**
node server.js

Runs on `http://localhost:4000`.

## Testing with Postman
1. Start the server.
2. Create a POST request to one of the URLs below.
3. Go to Body > raw > JSON and paste the example input.
4. Click Send

API Name | API URL | Input layout (sample) 

Car Value | http://localhost:4000/api/car-value | `{ "model": "y", "year": x }`
Quotation | http://localhost:4000/api/quote | `{ "car_value": x, "risk_rating": x }`
Discount Rate | http://localhost:4000/api/discount-rate | `{ "age": x, "experience": x }`

x = number
y (specifically for model) = car type?
