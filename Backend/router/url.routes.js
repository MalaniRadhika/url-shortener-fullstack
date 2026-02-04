const { urlsTable } = require("../models/urls.model.js");
const { shortnePostRequestBodySchema } = require("../validations/request.validations.js")
const db = require("../db/index.js")
const express = require('express');
// const { nanoid } = require("zod");
const { nanoid } = require("nanoid"); // ✅ correct
const { eq } = require('drizzle-orm')
const router = express.Router()
const { ensureAuthenticated } = require("../middlewares/auth.middleware.js");
const { usersTable } = require("../models/user.model.js");
router.post("/shorten", ensureAuthenticated, async (req, res) => {
    const userID = req.user?.id;

    const validationResult = await shortnePostRequestBodySchema.safeParseAsync(req.body)
    if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error })
    }

    const { url, code } = req.body
    const cd = nanoid(6)
    const [result] = await db.insert(urlsTable).values({
        targetURL: url,
        shortCode: code ?? cd,
        userId: req.user.id,
    }).returning({ id: urlsTable.id, shortCode: urlsTable.shortCode, targetURL: urlsTable.targetURL })

    return res.status(201).json({ id: result.id, shortCode: result.shortCode, targetUrl: result.targetURL })

})

router.get("/codes", ensureAuthenticated, async (req, res) => {
    const code = await db.select().from(urlsTable).where(eq(urlsTable.userId, req.user.id))
    return res.status(200).json({ code })
})

router.delete('/:id', ensureAuthenticated, async (req, res) => {
    const { id } = req.params.id;
    const { code } = req.query
    const userId = req.user.id

    let condition = and(eq(urlsTable.userId, userId), eq(urlsTable.id, id))

    if (code) {
        condition = and(condition, eq(urlsTable.shortCode, code))
    }
    const result = await db.select().from(urlsTable).where(condition).returning()
    if (result.length === 0) {
        return res.status(404).json({
            error: "nothing to delete"
        })
    }

    return res.status(200).json({
        deleted:true,
        count:result.length
    })
  
})




router.get("/:shortCode", async function (req, res) {
    const code = req.params.shortCode;
    const [result] = await db.select({ targetURL: urlsTable.targetURL }).from(urlsTable).where(eq(urlsTable.shortCode, code))

    if (!result) {
        return res.status(404).json({ error: 'invalid url' })
    }

    return res.redirect(result.targetURL)
})

module.exports = router