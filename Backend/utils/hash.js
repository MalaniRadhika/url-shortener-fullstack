

const crypto = require('crypto')
const { usersTable } = require("../models/index.js")
const db = require("../db/index.js")
const { eq } = require('drizzle-orm')
function hashPasswordWithsalt(password, salt=undefined) {
    const finalsalt = salt ?? crypto.randomBytes(16).toString("hex");

    const hashedPassword = crypto
        .pbkdf2Sync(password, finalsalt, 1000, 64, "sha512")
        .toString("hex");
    return { finalsalt, hashedPassword }
}

async function isUserExists(email) {
    const [exisitngUser] = await db.select().from(usersTable).where(eq(usersTable.email, email))
    console.log("exisitng user in function : ", exisitngUser)
    return exisitngUser
}



module.exports = { hashPasswordWithsalt, isUserExists }