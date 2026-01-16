const express = require('express');

const { userRouter } = require('./routes/user');
const { adminRouter } = require('./routes/admin');
const app = express();

app.use("api/vi/user", userRouter);
app.use("api/vi/admin", adminRouter);





app.listen(3000);
