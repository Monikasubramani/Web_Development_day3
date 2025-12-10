const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/KEC')
.then(() => console.log("Database connected successfully..."))
.catch((err) => console.log(err));

const userSchema = mongoose.Schema({
    id : { type:Number, required : true, unique : true },
    name : { type : String, required : true },
    email : { type : String, required : true, unique : true },
    phone : { type : String, required : true, unique : true }
},{
    timestamps : true
});

const user = mongoose.model("EmpDetails", userSchema);



// ✅ ✅ ADD USER (Your Existing API – untouched)
app.post('/adduser', async (req, res) => {
  try {
    const newUser = {
      id: req.body.id,
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone
    }

    await user(newUser).save();

    res.status(201).json({ message: "User added successfully.." });
  } catch (err) {
    res.status(500).json({ error: "Failed to add user.", err });
  }
});



// ✅ ✅ GET ALL USERS
app.get('/getusers', async (req, res) => {
  try {
    const users = await user.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users", err });
  }
});



// ✅ ✅ GET SINGLE USER BY ID
app.get('/getuser/:id', async (req, res) => {
  try {
    const singleUser = await user.findOne({ id: req.params.id });

    if (!singleUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(singleUser);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user", err });
  }
});

app.put('/updateuser/:id', async (req, res) => {
  try {
    const updatedUser = await user.findOneAndUpdate(
      { id: req.params.id },   // find by id
      {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone
      },
      { new: true }  // return updated document
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      updatedUser
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to update user", err });
  }
});


app.get('/finduser', async (req, res) => {
  try {
    const { email, phone } = req.query;

    const foundUser = await user.findOne({
      $or: [{ email }, { phone }]
    });

    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(foundUser);

  } catch (err) {
    res.status(500).json({ error: "Failed to find user", err });
  }
});



app.delete('/deleteuser/:id', async (req, res) => {
  try {
    const deletedUser = await user.findOneAndDelete({
      id: req.params.id
    });

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User deleted successfully",
      deletedUser
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to delete user", err });
  }
});



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
