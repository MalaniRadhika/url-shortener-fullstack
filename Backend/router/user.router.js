const express = require('express')
const jwt = require('jsonwebtoken')
const { hashPasswordWithsalt, isUserExists } = require("../utils/hash.js")
const { signupPostBodyRequestSchema, loginPostBodyRequestSchema } = require('../validations/request.validations.js')
const {createUserToken} = require('../utils/token.js')

const{usersTable}  = require("../models/index.js")
const db = require("../db/index.js")
const { eq } = require('drizzle-orm')
const router = express.Router()
router.post("/signup", async (req, res) => {
    // 
    const validationResult = await signupPostBodyRequestSchema.safeParseAsync(req.body)
    if (validationResult.error) {
        return res.status(401).json({ error: validationResult.error.message })
    }
    const { firstname, lastname, email, age, password } = req.body;
    // const [exisitngUser] = await db.select().from(usersTable).where(eq(usersTable.email, email))
    const exisitngUser = await isUserExists(email)
    if (exisitngUser) {
        return res.status(200).json({ status: "exisitng", message: "user with these email already exist kindly login" })
    }
    // 🔐 Hash password

    const { finalsalt, hashedPassword } = hashPasswordWithsalt(password)
    console.log("a=salt is : ",finalsalt)
    console.log("   age,",hashedPassword)
    const [newUserId] = await db.insert(usersTable).values({
        firstName: firstname,
        lastName: lastname,
        email,
        age,
        password: hashedPassword ,
        salt:finalsalt,

    }).returning({ id: usersTable.id })
    return res.status(201).json({
        status: "success", data: newUserId.id
    })
})



router.post("/login", async (req, res) => {
    const validationResult = await loginPostBodyRequestSchema.safeParseAsync(req.body)
    if (!validationResult.success) {
        return res.status(200).json({ error: validationResult.error.message })
    }
    const { email, password } = req.body

    const exisitngUser = await isUserExists(email);
    if (!exisitngUser) {
        return res.status(200).json({ status: "fail", message: "User not found. Please sign up first." })

    }
    console.log("inside if ")
    const { hashedPassword } = hashPasswordWithsalt(password, exisitngUser.salt)
    console.log("hashedPassword : ", hashedPassword)
    if (hashedPassword !== exisitngUser.password) {
        console.log("wrong password")
        return res.status(200).json({ status: "wrong", message: "login  with wrng password" })
    }
    console.log("inside check equality ")
    const token = createUserToken({ id: exisitngUser.id })
    // jwt.sign({ id: exisitngUser.id }, process.env.SECRET_KEY)
    return res.status(200).json({ status: "success", message: "login successfullllyyyy", token })
})
module.exports = router