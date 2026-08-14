const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Therapist = require("../models/Therapist");

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      bio,
      specializations,
      languages
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const existingTherapist = await Therapist.findOne({ email });

    if (existingTherapist) {
      return res.status(400).json({
        message: "Therapist already exists"
      });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    let slug = baseSlug;
    let count = 1;

    while (await Therapist.findOne({ slug })) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    const therapist = await Therapist.create({
      name,
      email,
      password_hash,
      slug,
      bio: bio || "",
      specializations: specializations || [],
      languages: languages || []
    });

    res.status(201).json({
      message: "Registration successful",
      token: generateToken(therapist._id),
      therapist: {
        id: therapist._id,
        name: therapist.name,
        email: therapist.email,
        slug: therapist.slug
      }
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
};

const login = async (req, res) => {

  try {

    const { email, password } = req.body;


    console.log("Login email:", email);
    console.log("Password received:", password);


    const therapist =
      await Therapist.findOne({ email });


    console.log(
      "Therapist found:",
      therapist
    );


    if (!therapist) {

      return res.status(401).json({
        message:"Invalid email or password"
      });

    }


    console.log("Entered password:", password);

    console.log(
      "Stored hash:",
      therapist.password_hash
    );


    const passwordMatch =
      await bcrypt.compare(
        password,
        therapist.password_hash
      );

    console.log(
      "Password match:",
      passwordMatch
    );



    if (!passwordMatch) {

      return res.status(401).json({
        message:"Invalid email or password"
      });

    }


    res.json({

      message:"Login successful",

      token:
        generateToken(
          therapist._id
        ),


      therapist:{
        id:therapist._id,
        name:therapist.name,
        email:therapist.email,
        slug:therapist.slug
      }

    });



  } catch(error) {


    console.error(error);


    res.status(500).json({
      message:"Server error"
    });


  }

};
module.exports = {
  register,
  login
};