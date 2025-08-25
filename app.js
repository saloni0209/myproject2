const express = require('express');
const contactRouting = require('./routes/contact.routing');
const attendanceRouting   =require ('./routes/attendance.routing')
const chargesRouting = require ("./routes/charges.routing")
const scheduleRouting = require('./routes/schedule.routing')
const trainerRouting = require('./routes/trainer.routing')
const userRouting = require('./routes/users.routing')

const paymentRouting= require('./routes/payment.routing')
const register = require('./routes/registration.routing')
const login =require("./routes/login.routning")
const userScheduleRouting= require("./routes/userschedule.routing")
const usercontact= require('./routes/usercontactus.routing')
const usercharges = require('./routes/userCharges.routing')
const userPayment =require('./routes/userpayment.routing')
const usertrainer = require('./routes/usertrainer.routing')

const cors = require('cors'); 
const app = express();

app.use(cors());
app.use(express.json());

// Use the correct exported routing object
app.use('/api/contact_us', contactRouting);  // 
app.use('/api/attendance', attendanceRouting);
app.use('/api/class_charges', chargesRouting);  // Corrected to use 'trainerrouting.routing'
app.use('/api/class_schedule',scheduleRouting);  // Corrected to use '
app.use('/api/trainers', trainerRouting);  // Corrected to use 'trainerrouting.routing'
app.use('/api/users', userRouting);  // Corrected to use 'trainerrouting.routing'
app.use('/api/payment_mode', paymentRouting);
app.use('/api/register',register);
app.use('/api/login',login)
app.use('/api/userschedule',userScheduleRouting);
app.use('/api/usercontact',usercontact)
app.use('/api/usercharge',usercharges)
app.use('/api/userpayment',userPayment)
app.use('/api/usertrainer',usertrainer)
app.use((err, req, res , next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = 10000;
app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
