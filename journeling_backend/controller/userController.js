const User = require("../model/userModel");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const Profile = require("../model/profileModel");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function createUserController(req, res) {
	const name = req.body.name;
	const email = req.body.email;
	const password = req.body.password;

	if (!name || !email || !password) {
		return res.status(400).json({
			message: "All Fields are required",
		});
	}

	const checkUser = await User.findOne({ email });
	if (checkUser) {
		return res.status(400).json({
			message: "User with this email already exists",
		});
	}

	const encryptPassword = await bcrypt.hash(password, 10);

	const data = {
		name,
		email,
		password: encryptPassword,
	};

	const user = await User.create(data);
  await user.save();

  const profile = new Profile({ user: user._id });
  await profile.save();

	res.status(201).json({
		message: "User registered successfully",
		user: user,
		profile,
	});
}

// Google login controller
// async function googleLoginController(req, res) {
// 	try {
// 		const { token } = req.body;

// 		const ticket = await client.verifyIdToken({
// 			idToken: token,
// 			audience: process.env.GOOGLE_CLIENT_ID,
// 		});

// 		const payload = ticket.getPayload();
// 		const { email, name, sub: googleId } = payload;

// 		let user = await User.findOne({ email });
// 		if (!user) {
// 			user = await User.create({ name, email, googleId });
// 		}

// 		const accessToken = jwt.sign(
// 			{ id: user._id, role: user.role },
// 			process.env.AUTH_SECRET_KEY,
// 			{ expiresIn: "1h" }
// 		);

// 		res.status(200).json({ accessToken });
// 	} catch (error) {
// 		console.log("Google login error =>", error);
// 		res.status(500).json({ message: "Google login failed" });
// 	}
// }

async function loginHandleController(req, res) {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({
			message: "All Fields are required",
		});
	}

	const checkUser = await User.findOne({ email }).select("+password");
	if (!checkUser) {
		return res.status(400).json({
			message: "User with this email does not exist",
		});
	}

	const comparePassword = await bcrypt.compare(password, checkUser.password);
	if (comparePassword) {
		const token = jwt.sign(
			{
				id: checkUser._id,
				role: checkUser.role,
			},
			process.env.AUTH_SECRET_KEY,
			{
				expiresIn: "1h",
			}
		);

		res.status(200).json({
			message: "Login Successful",
			accessToken: token,
		});
	} else {
		return res.status(400).json({
			message: "Invalid Credentials",
		});
	}
}

async function getUserListController(req, res) {
	const userList = await User.find();

	res.status(200).json({
		message: "User List",
		users: userList,
	});
}

module.exports = {
	createUserController,
	loginHandleController,
	getUserListController,
	// googleLoginController, 
};
