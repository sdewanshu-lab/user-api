# User Management API

A simple **REST API** built using *Node.js*, *Express.js*, *MongoDB* and *mongoose*.

### Features:

- Create user

- Get **all** users

* Get a **single** user by `id`

- Update user

- Delete user

- User data validatons

- MongoDB Atlas support

- CORS enabled

### Data to be entered:

1. Name

2. Email

3. Age

4. City

### API Endpoints:

| Method | Endpoint | Description |
|:------:|:--------:|:-----------:|
| POST | /users | Create a user |
| GET | /users | Get all users |
| GET | /users | Get a user by id |
| PUT | /users | Update a user |
| DELETE | /users | Delete a user |

### installation and starting: 

- Use `npm install` for installing

- Use `npm run start` or `node server.js` to start the server

### Technologies used:

1. Node.js

2. Express.js

3. MongoDB

4. Mongoose

### Environmet Variables:

```.env
    MONGO_URI = your_mongodb_uri
    PORT = your_port_number
```